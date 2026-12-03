import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AppInstanceStreamingConfigurationSchema,
  AreaCodeSchema,
  ArnSchema,
  ArtifactsConfigurationSchema,
  AssociatePhoneNumberWithUserResponseSchema,
  AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema,
  AssociatePhoneNumbersWithVoiceConnectorResponseSchema,
  AssociateSigninDelegateGroupsWithAccountResponseSchema,
  BatchCreateAttendeeResponseSchema,
  BatchCreateChannelMembershipResponseSchema,
  BatchCreateRoomMembershipResponseSchema,
  BatchDeletePhoneNumberResponseSchema,
  BatchSuspendUserResponseSchema,
  BatchUnsuspendUserResponseSchema,
  BatchUpdatePhoneNumberResponseSchema,
  BatchUpdateUserResponseSchema,
  BooleanSchema,
  CallingRegionListSchema,
  CapabilitySchema,
  ChannelRetentionSettingsSchema,
  ChimeArnSchema,
  ConversationRetentionSettingsSchema,
  CountrySchema,
  CpsLimitSchema,
  CreateAccountResponseSchema,
  CreateAppInstanceAdminResponseSchema,
  CreateAppInstanceResponseSchema,
  CreateAppInstanceUserResponseSchema,
  CreateAttendeeRequestItemSchema,
  CreateAttendeeResponseSchema,
  CreateBotResponseSchema,
  CreateChannelBanResponseSchema,
  CreateChannelMembershipResponseSchema,
  CreateChannelModeratorResponseSchema,
  CreateChannelResponseSchema,
  CreateMediaCapturePipelineResponseSchema,
  CreateMeetingDialOutResponseSchema,
  CreateMeetingResponseSchema,
  CreateMeetingWithAttendeesResponseSchema,
  CreatePhoneNumberOrderResponseSchema,
  CreateProxySessionResponseSchema,
  CreateRoomMembershipResponseSchema,
  CreateRoomResponseSchema,
  CreateSipMediaApplicationCallResponseSchema,
  CreateSipMediaApplicationResponseSchema,
  CreateSipRuleResponseSchema,
  CreateUserResponseSchema,
  CreateVoiceConnectorGroupResponseSchema,
  CreateVoiceConnectorResponseSchema,
  CredentialSchema,
  DNISEmergencyCallingConfigurationListSchema,
  DataRetentionInHoursSchema,
  DeleteAccountResponseSchema,
  DescribeAppInstanceAdminResponseSchema,
  DescribeAppInstanceResponseSchema,
  DescribeAppInstanceUserResponseSchema,
  DescribeChannelBanResponseSchema,
  DescribeChannelMembershipForAppInstanceUserResponseSchema,
  DescribeChannelMembershipResponseSchema,
  DescribeChannelModeratedByAppInstanceUserResponseSchema,
  DescribeChannelModeratorResponseSchema,
  DescribeChannelResponseSchema,
  DisassociatePhoneNumberFromUserResponseSchema,
  DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema,
  DisassociatePhoneNumbersFromVoiceConnectorResponseSchema,
  DisassociateSigninDelegateGroupsFromAccountResponseSchema,
  E164PhoneNumberSchema,
  EmailAddressSchema,
  EngineTranscribeMedicalSettingsSchema,
  EngineTranscribeSettingsSchema,
  GetAccountResponseSchema,
  GetAccountSettingsResponseSchema,
  GetAppInstanceRetentionSettingsResponseSchema,
  GetAppInstanceStreamingConfigurationsResponseSchema,
  GetAttendeeResponseSchema,
  GetBotResponseSchema,
  GetChannelMessageResponseSchema,
  GetEventsConfigurationResponseSchema,
  GetGlobalSettingsResponseSchema,
  GetMediaCapturePipelineResponseSchema,
  GetMeetingResponseSchema,
  GetMessagingSessionEndpointResponseSchema,
  GetPhoneNumberOrderResponseSchema,
  GetPhoneNumberResponseSchema,
  GetPhoneNumberSettingsResponseSchema,
  GetProxySessionResponseSchema,
  GetRetentionSettingsResponseSchema,
  GetRoomResponseSchema,
  GetSipMediaApplicationLoggingConfigurationResponseSchema,
  GetSipMediaApplicationResponseSchema,
  GetSipRuleResponseSchema,
  GetUserResponseSchema,
  GetUserSettingsResponseSchema,
  GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  GetVoiceConnectorGroupResponseSchema,
  GetVoiceConnectorLoggingConfigurationResponseSchema,
  GetVoiceConnectorOriginationResponseSchema,
  GetVoiceConnectorProxyResponseSchema,
  GetVoiceConnectorResponseSchema,
  GetVoiceConnectorStreamingConfigurationResponseSchema,
  GetVoiceConnectorTerminationHealthResponseSchema,
  GetVoiceConnectorTerminationResponseSchema,
  InviteUsersResponseSchema,
  ListAccountsResponseSchema,
  ListAppInstanceAdminsResponseSchema,
  ListAppInstanceUsersResponseSchema,
  ListAppInstancesResponseSchema,
  ListAttendeeTagsResponseSchema,
  ListAttendeesResponseSchema,
  ListBotsResponseSchema,
  ListChannelBansResponseSchema,
  ListChannelMembershipsForAppInstanceUserResponseSchema,
  ListChannelMembershipsResponseSchema,
  ListChannelMessagesResponseSchema,
  ListChannelModeratorsResponseSchema,
  ListChannelsModeratedByAppInstanceUserResponseSchema,
  ListChannelsResponseSchema,
  ListMediaCapturePipelinesResponseSchema,
  ListMeetingTagsResponseSchema,
  ListMeetingsResponseSchema,
  ListPhoneNumberOrdersResponseSchema,
  ListPhoneNumbersResponseSchema,
  ListProxySessionsResponseSchema,
  ListRoomMembershipsResponseSchema,
  ListRoomsResponseSchema,
  ListSipMediaApplicationsResponseSchema,
  ListSipRulesResponseSchema,
  ListSupportedPhoneNumberCountriesResponseSchema,
  ListTagsForResourceResponseSchema,
  ListUsersResponseSchema,
  ListVoiceConnectorGroupsResponseSchema,
  ListVoiceConnectorTerminationCredentialsResponseSchema,
  ListVoiceConnectorsResponseSchema,
  LogoutUserResponseSchema,
  MembershipItemSchema,
  NonEmptyStringSchema,
  OriginationRouteListSchema,
  PutAppInstanceRetentionSettingsResponseSchema,
  PutAppInstanceStreamingConfigurationsResponseSchema,
  PutEventsConfigurationResponseSchema,
  PutRetentionSettingsResponseSchema,
  PutSipMediaApplicationLoggingConfigurationResponseSchema,
  PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  PutVoiceConnectorLoggingConfigurationResponseSchema,
  PutVoiceConnectorOriginationResponseSchema,
  PutVoiceConnectorProxyResponseSchema,
  PutVoiceConnectorStreamingConfigurationResponseSchema,
  PutVoiceConnectorTerminationResponseSchema,
  RedactChannelMessageResponseSchema,
  RedactConversationMessageResponseSchema,
  RedactRoomMessageResponseSchema,
  RegenerateSecurityTokenResponseSchema,
  ResetPersonalPINResponseSchema,
  RestorePhoneNumberResponseSchema,
  RoomRetentionSettingsSchema,
  SearchAvailablePhoneNumbersResponseSchema,
  SendChannelMessageResponseSchema,
  SensitiveStringSchema,
  SigninDelegateGroupSchema,
  SipMediaApplicationEndpointSchema,
  SipRuleTargetApplicationSchema,
  SourceConfigurationSchema,
  StartMeetingTranscriptionResponseSchema,
  StopMeetingTranscriptionResponseSchema,
  StreamingNotificationTargetListSchema,
  StringListSchema,
  StringSchema,
  TagKeySchema,
  TagSchema,
  TelephonySettingsSchema,
  UpdateAccountResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateAppInstanceResponseSchema,
  UpdateAppInstanceUserResponseSchema,
  UpdateBotResponseSchema,
  UpdateChannelMessageResponseSchema,
  UpdateChannelReadMarkerResponseSchema,
  UpdateChannelResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
  UpdatePhoneNumberResponseSchema,
  UpdateProxySessionResponseSchema,
  UpdateRoomMembershipResponseSchema,
  UpdateRoomResponseSchema,
  UpdateSipMediaApplicationCallResponseSchema,
  UpdateSipMediaApplicationResponseSchema,
  UpdateSipRuleResponseSchema,
  UpdateUserRequestItemSchema,
  UpdateUserResponseSchema,
  UpdateVoiceConnectorGroupResponseSchema,
  UpdateVoiceConnectorResponseSchema,
  ValidateE911AddressResponseSchema,
  VoiceConnectorItemSchema,
} from './components'

export const contract = {
  postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumber: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users/{userId}#operation=associate-phone-number',
      description: 'Associates a phone number with the specified Amazon Chime user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        operation: v.literal('associate-phone-number'),
        E164PhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('The phone number, in E.164 format.'),
        ),
      }),
    )
    .output(AssociatePhoneNumberWithUserResponseSchema),
  postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/voice-connectors/{voiceConnectorId}#operation=associate-phone-numbers',
      description: 'Associates phone numbers with the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('associate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
        ForceAssociate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            ),
          ),
        ),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorResponseSchema),
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/voice-connector-groups/{voiceConnectorGroupId}#operation=associate-phone-numbers',
      description:
        'Associates phone numbers with the specified Amazon Chime Voice Connector group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('associate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
        ForceAssociate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            ),
          ),
        ),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema),
  postAccountsAccountIdOperationAssociateSigninDelegateGroups: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}#operation=associate-signin-delegate-groups',
      description:
        'Associates the specified sign-in delegate groups with the specified Amazon Chime account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('associate-signin-delegate-groups'),
        SigninDelegateGroups: v.pipe(
          v.array(SigninDelegateGroupSchema),
          v.description('The sign-in delegate groups.'),
        ),
      }),
    )
    .output(AssociateSigninDelegateGroupsWithAccountResponseSchema),
  postMeetingsMeetingIdAttendeesOperationBatchCreate: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/attendees#operation=batch-create',
      description:
        ' Creates up to 100 new attendees for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('batch-create'),
        Attendees: v.pipe(
          v.array(CreateAttendeeRequestItemSchema),
          v.description('The request containing the attendees to create.'),
        ),
      }),
    )
    .output(BatchCreateAttendeeResponseSchema),
  postChannelsChannelArnMembershipsOperationBatchCreate: oc
    .route({
      method: 'POST',
      path: '/channels/{channelArn}/memberships#operation=batch-create',
      description: 'Adds a specified number of users to a channel.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        operation: v.literal('batch-create'),
        Type: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'HIDDEN']),
            v.description(
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
            ),
          ),
        ),
        MemberArns: v.pipe(
          v.pipe(v.array(ChimeArnSchema), v.minLength(1), v.maxLength(100)),
          v.description('The ARNs of the members you want to add to the channel.'),
        ),
      }),
    )
    .output(BatchCreateChannelMembershipResponseSchema),
  postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/rooms/{roomId}/memberships#operation=batch-create',
      description:
        'Adds up to 50 members to a chat room in an Amazon Chime Enterprise account. Members can be users or bots. The member role designates whether the member is a chat room administrator or a general chat room member.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('batch-create'),
        MembershipItemList: v.pipe(
          v.pipe(v.array(MembershipItemSchema), v.maxLength(50)),
          v.description('The list of membership items.'),
        ),
      }),
    )
    .output(BatchCreateRoomMembershipResponseSchema),
  postPhoneNumbersOperationBatchDelete: oc
    .route({
      method: 'POST',
      path: '/phone-numbers#operation=batch-delete',
      description:
        '<p> Moves phone numbers into the <b>Deletion queue</b>. Phone numbers must be disassociated from any users or Amazon Chime Voice Connectors before they can be deleted. </p> <p> Phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        operation: v.literal('batch-delete'),
        PhoneNumberIds: v.pipe(
          v.pipe(v.array(StringSchema), v.minLength(1)),
          v.description('List of phone number IDs.'),
        ),
      }),
    )
    .output(BatchDeletePhoneNumberResponseSchema),
  postAccountsAccountIdUsersOperationSuspend: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users#operation=suspend',
      description:
        '<p>Suspends up to 50 users from a <code>Team</code> or <code>EnterpriseLWA</code> Amazon Chime account. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.</p> <p>Users suspended from a <code>Team</code> account are disassociated from the account,but they can continue to use Amazon Chime as free users. To remove the suspension from suspended <code>Team</code> account users, invite them to the <code>Team</code> account again. You can use the <a>InviteUsers</a> action to do so.</p> <p>Users suspended from an <code>EnterpriseLWA</code> account are immediately signed out of Amazon Chime and can no longer sign in. To remove the suspension from suspended <code>EnterpriseLWA</code> account users, use the <a>BatchUnsuspendUser</a> action.</p> <p> To sign out users without suspending them, use the <a>LogoutUser</a> action. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('suspend'),
        UserIdList: v.pipe(
          v.pipe(v.array(NonEmptyStringSchema), v.maxLength(50)),
          v.description('The request containing the user IDs to suspend.'),
        ),
      }),
    )
    .output(BatchSuspendUserResponseSchema),
  postAccountsAccountIdUsersOperationUnsuspend: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users#operation=unsuspend',
      description:
        '<p>Removes the suspension from up to 50 previously suspended users for the specified Amazon Chime <code>EnterpriseLWA</code> account. Only users on <code>EnterpriseLWA</code> accounts can be unsuspended using this action. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html"> Managing Your Amazon Chime Accounts </a> in the account types, in the <i>Amazon Chime Administration Guide</i>. </p> <p> Previously suspended users who are unsuspended using this action are returned to <code>Registered</code> status. Users who are not previously suspended are ignored. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('unsuspend'),
        UserIdList: v.pipe(
          v.pipe(v.array(NonEmptyStringSchema), v.maxLength(50)),
          v.description('The request containing the user IDs to unsuspend.'),
        ),
      }),
    )
    .output(BatchUnsuspendUserResponseSchema),
  postPhoneNumbersOperationBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/phone-numbers#operation=batch-update',
      description:
        '<p>Updates phone number product types or calling names. You can update one attribute at a time for each <code>UpdatePhoneNumberRequestItem</code>. For example, you can update the product type or the calling name.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take up to 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        operation: v.literal('batch-update'),
        UpdatePhoneNumberRequestItems: v.pipe(
          v.array(UpdatePhoneNumberRequestItemSchema),
          v.description(
            'The request containing the phone number IDs and product types or calling names to update.',
          ),
        ),
      }),
    )
    .output(BatchUpdatePhoneNumberResponseSchema),
  getAccountsAccountIdUsers: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/users',
      description:
        'Lists the users that belong to the specified Amazon Chime account. You can specify an email address to list only the user that the email address belongs to.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'user-email': v.optional(v.pipe(v.string(), v.regex(/.+@.+\..+/))),
        'user-type': v.optional(v.picklist(['PrivateUser', 'SharedDevice'])),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListUsersResponseSchema),
  postAccountsAccountIdUsers: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users',
      description:
        'Updates user details within the <a>UpdateUserRequestItem</a> object for up to 20 users for the specified Amazon Chime account. Currently, only <code>LicenseType</code> updates are supported for this action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        UpdateUserRequestItems: v.pipe(
          v.pipe(v.array(UpdateUserRequestItemSchema), v.maxLength(20)),
          v.description('The request containing the user IDs and details to update.'),
        ),
      }),
    )
    .output(BatchUpdateUserResponseSchema),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      description:
        "Lists the Amazon Chime accounts under the administrator's AWS account. You can filter accounts by account name prefix. To find out which Amazon Chime account a user belongs to, you can filter by the user's email address, which returns one account result.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.optional(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
        ),
        'user-email': v.optional(v.pipe(v.string(), v.regex(/.+@.+\..+/))),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAccountsResponseSchema),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      description:
        'Creates an Amazon Chime account under the administrator\'s AWS account. Only <code>Team</code> account types are currently supported for this action. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the Amazon Chime account.'),
        ),
      }),
    )
    .output(CreateAccountResponseSchema),
  getAppInstances: oc
    .route({
      method: 'GET',
      path: '/app-instances',
      description:
        'Lists all Amazon Chime <code>AppInstance</code>s created under a single AWS account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAppInstancesResponseSchema),
  postAppInstances: oc
    .route({
      method: 'POST',
      path: '/app-instances',
      description:
        'Creates an Amazon Chime SDK messaging <code>AppInstance</code> under an AWS account. Only SDK messaging customers use this API. <code>CreateAppInstance</code> supports idempotency behavior as described in the AWS API Standard.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The name of the <code>AppInstance</code>.'),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
            ),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The <code>ClientRequestToken</code> of the <code>AppInstance</code>.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('Tags assigned to the <code>AppInstance</code>.'),
          ),
        ),
      }),
    )
    .output(CreateAppInstanceResponseSchema),
  getAppInstancesAppInstanceArnAdmins: oc
    .route({
      method: 'GET',
      path: '/app-instances/{appInstanceArn}/admins',
      description: 'Returns a list of the administrators in the <code>AppInstance</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAppInstanceAdminsResponseSchema),
  postAppInstancesAppInstanceArnAdmins: oc
    .route({
      method: 'POST',
      path: '/app-instances/{appInstanceArn}/admins',
      description:
        '<p>Promotes an <code>AppInstanceUser</code> to an <code>AppInstanceAdmin</code>. The promoted user can perform the following actions. </p> <ul> <li> <p> <code>ChannelModerator</code> actions across all channels in the <code>AppInstance</code>.</p> </li> <li> <p> <code>DeleteChannelMessage</code> actions.</p> </li> </ul> <p>Only an <code>AppInstanceUser</code> can be promoted to an <code>AppInstanceAdmin</code> role.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        AppInstanceAdminArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the administrator of the current <code>AppInstance</code>.'),
        ),
      }),
    )
    .output(CreateAppInstanceAdminResponseSchema),
  postAppInstanceUsers: oc
    .route({
      method: 'POST',
      path: '/app-instance-users',
      description:
        'Creates a user under an Amazon Chime <code>AppInstance</code>. The request consists of a unique <code>appInstanceUserId</code> and <code>Name</code> for that user.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        AppInstanceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the <code>AppInstance</code> request.'),
        ),
        AppInstanceUserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The user ID of the <code>AppInstance</code>.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description("The user's name."),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description("The request's metadata. Limited to a 1KB string in UTF-8."),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The token assigned to the user requesting an <code>AppInstance</code>.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('Tags assigned to the <code>AppInstanceUser</code>.'),
          ),
        ),
      }),
    )
    .output(CreateAppInstanceUserResponseSchema),
  getMeetingsMeetingIdAttendees: oc
    .route({
      method: 'GET',
      path: '/meetings/{meetingId}/attendees',
      description:
        ' Lists the attendees for the specified Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAttendeesResponseSchema),
  postMeetingsMeetingIdAttendees: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/attendees',
      description:
        ' Creates a new attendee for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        ExternalUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
            v.description('The tag key-value pairs.'),
          ),
        ),
      }),
    )
    .output(CreateAttendeeResponseSchema),
  getAccountsAccountIdBots: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/bots',
      description:
        "Lists the bots associated with the administrator's Amazon Chime Enterprise account ID.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListBotsResponseSchema),
  postAccountsAccountIdBots: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/bots',
      description: 'Creates a bot for an Amazon Chime Enterprise account.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        DisplayName: v.pipe(v.string(), v.description('The bot display name.')),
        Domain: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description('The domain of the Amazon Chime Enterprise account.'),
          ),
        ),
      }),
    )
    .output(CreateBotResponseSchema),
  postChannels: oc
    .route({
      method: 'POST',
      path: '/channels',
      description:
        "<p>Creates a channel to which you can add users and send messages.</p> <p> <b>Restriction</b>: You can't change a channel's privacy.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        AppInstanceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the channel request.'),
        ),
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The name of the channel.'),
        ),
        Mode: v.optional(
          v.pipe(
            v.picklist(['UNRESTRICTED', 'RESTRICTED']),
            v.description(
              'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
            ),
          ),
        ),
        Privacy: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
            ),
          ),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata of the creation request. Limited to 1KB and UTF-8.'),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The client token for the request. An <code>Idempotency</code> token.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('The tags for the creation request.'),
          ),
        ),
      }),
    )
    .output(CreateChannelResponseSchema),
  getChannelsChannelArnBans: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/bans',
      description:
        '<p>Lists all the users banned from a particular channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelBansResponseSchema),
  postChannelsChannelArnBans: oc
    .route({
      method: 'POST',
      path: '/channels/{channelArn}/bans',
      description:
        "<p>Permanently bans a member from a channel. Moderators can't add banned members to a channel. To undo a ban, you first have to <code>DeleteChannelBan</code>, and then <code>CreateChannelMembership</code>. Bans are cleaned up when you delete users or channels.</p> <p>If you ban a user who is already part of a channel, that user is automatically kicked from the channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        MemberArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the member being banned.'),
        ),
      }),
    )
    .output(CreateChannelBanResponseSchema),
  getChannelsChannelArnMemberships: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/memberships',
      description:
        '<p>Lists all channel memberships in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        type: v.optional(v.picklist(['DEFAULT', 'HIDDEN'])),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelMembershipsResponseSchema),
  postChannelsChannelArnMemberships: oc
    .route({
      method: 'POST',
      path: '/channels/{channelArn}/memberships',
      description:
        '<p>Adds a user to a channel. The <code>InvitedBy</code> response field is derived from the request header. A channel member can:</p> <ul> <li> <p>List messages</p> </li> <li> <p>Send messages</p> </li> <li> <p>Receive messages</p> </li> <li> <p>Edit their own messages</p> </li> <li> <p>Leave the channel</p> </li> </ul> <p>Privacy settings impact this action as follows:</p> <ul> <li> <p>Public Channels: You do not need to be a member to list messages, but you must be a member to send messages.</p> </li> <li> <p>Private Channels: You must be a member to list or send messages.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        MemberArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the member you want to add to the channel.'),
        ),
        Type: v.pipe(
          v.picklist(['DEFAULT', 'HIDDEN']),
          v.description(
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          ),
        ),
      }),
    )
    .output(CreateChannelMembershipResponseSchema),
  getChannelsChannelArnModerators: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/moderators',
      description:
        '<p>Lists all the moderators for a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelModeratorsResponseSchema),
  postChannelsChannelArnModerators: oc
    .route({
      method: 'POST',
      path: '/channels/{channelArn}/moderators',
      description:
        '<p>Creates a new <code>ChannelModerator</code>. A channel moderator can:</p> <ul> <li> <p>Add and remove other members of the channel.</p> </li> <li> <p>Add and remove other moderators of the channel.</p> </li> <li> <p>Add and remove user bans for the channel.</p> </li> <li> <p>Redact messages in the channel.</p> </li> <li> <p>List messages in the channel.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        ChannelModeratorArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the moderator.'),
        ),
      }),
    )
    .output(CreateChannelModeratorResponseSchema),
  getMediaCapturePipelines: oc
    .route({
      method: 'GET',
      path: '/media-capture-pipelines',
      description: 'Returns a list of media capture pipelines.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMediaCapturePipelinesResponseSchema),
  postMediaCapturePipelines: oc
    .route({
      method: 'POST',
      path: '/media-capture-pipelines',
      description: 'Creates a media capture pipeline.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceType: v.pipe(
          v.literal('ChimeSdkMeeting'),
          v.description(
            'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
          ),
        ),
        SourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('ARN of the source from which the media artifacts are captured.'),
        ),
        SinkType: v.pipe(
          v.literal('S3Bucket'),
          v.description(
            'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
          ),
        ),
        SinkArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The ARN of the sink type.'),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
            ),
          ),
        ),
        ChimeSdkMeetingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceConfiguration: v.intersect([
                  SourceConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The source configuration for a specified media capture pipeline.',
                    ),
                  ),
                ]),
                ArtifactsConfiguration: v.intersect([
                  ArtifactsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration for the artifacts in an Amazon Chime SDK meeting.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
            ),
          ),
        ),
      }),
    )
    .output(CreateMediaCapturePipelineResponseSchema),
  getMeetings: oc
    .route({
      method: 'GET',
      path: '/meetings',
      description:
        ' Lists up to 100 active Amazon Chime SDK meetings. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMeetingsResponseSchema),
  postMeetings: oc
    .route({
      method: 'POST',
      path: '/meetings',
      description:
        ' Creates a new Amazon Chime SDK meeting in the specified media Region with no initial attendees. For more information about specifying media Regions, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/chime-sdk-meetings-regions.html">Amazon Chime SDK Media Regions</a> in the <i>Amazon Chime SDK Developer Guide</i> . For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The unique identifier for the client request. Use a different token for different meetings.',
          ),
        ),
        ExternalMeetingId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The external meeting ID.'),
          ),
        ),
        MeetingHostId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('Reserved.'),
          ),
        ),
        MediaRegion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('The tag key-value pairs.'),
          ),
        ),
        NotificationsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SnsTopicArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The SNS topic ARN.')),
                ]),
                SqsQueueArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The SQS queue ARN.')),
                ]),
              }),
            ),
            v.description(
              ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
            ),
          ),
        ),
      }),
    )
    .output(CreateMeetingResponseSchema),
  postMeetingsMeetingIdDialOuts: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/dial-outs',
      description:
        '<p>Uses the join token and call metadata in a meeting request (From number, To number, and so forth) to initiate an outbound call to a public switched telephone network (PSTN) and join them into a Chime meeting. Also ensures that the From number belongs to the customer.</p> <p>To play welcome audio or implement an interactive voice response (IVR), use the <code>CreateSipMediaApplicationCall</code> action with the corresponding SIP media application ID.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        FromPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description(
            'Phone number used as the caller ID when the remote party receives a call.',
          ),
        ),
        ToPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('Phone number called when inviting someone to a meeting.'),
        ),
        JoinToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/]+$/),
            v.minCodePoints(2),
            v.maxCodePoints(2048),
          ),
          v.description(
            'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
          ),
        ),
      }),
    )
    .output(CreateMeetingDialOutResponseSchema),
  postMeetingsOperationCreateAttendees: oc
    .route({
      method: 'POST',
      path: '/meetings#operation=create-attendees',
      description:
        ' Creates a new Amazon Chime SDK meeting in the specified media Region, with attendees. For more information about specifying media Regions, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/chime-sdk-meetings-regions.html">Amazon Chime SDK Media Regions</a> in the <i>Amazon Chime SDK Developer Guide</i> . For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        operation: v.literal('create-attendees'),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The unique identifier for the client request. Use a different token for different meetings.',
          ),
        ),
        ExternalMeetingId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The external meeting ID.'),
          ),
        ),
        MeetingHostId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('Reserved.'),
          ),
        ),
        MediaRegion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('The tag key-value pairs.'),
          ),
        ),
        NotificationsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SnsTopicArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The SNS topic ARN.')),
                ]),
                SqsQueueArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The SQS queue ARN.')),
                ]),
              }),
            ),
            v.description(
              ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
            ),
          ),
        ),
        Attendees: v.optional(
          v.pipe(
            v.pipe(v.array(CreateAttendeeRequestItemSchema), v.minLength(1), v.maxLength(10)),
            v.description('The request containing the attendees to create.'),
          ),
        ),
      }),
    )
    .output(CreateMeetingWithAttendeesResponseSchema),
  getPhoneNumberOrders: oc
    .route({
      method: 'GET',
      path: '/phone-number-orders',
      description: "Lists the phone number orders for the administrator's Amazon Chime account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListPhoneNumberOrdersResponseSchema),
  postPhoneNumberOrders: oc
    .route({
      method: 'POST',
      path: '/phone-number-orders',
      description:
        'Creates an order for phone numbers to be provisioned. For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ProductType: v.pipe(
          v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
          v.description('The phone number product type.'),
        ),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    )
    .output(CreatePhoneNumberOrderResponseSchema),
  getVoiceConnectorsVoiceConnectorIdProxySessions: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/proxy-sessions',
      description: 'Lists the proxy sessions for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        status: v.optional(v.picklist(['Open', 'InProgress', 'Closed'])),
        'next-token': v.optional(v.pipe(v.string(), v.maxCodePoints(65535))),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListProxySessionsResponseSchema),
  postVoiceConnectorsVoiceConnectorIdProxySessions: oc
    .route({
      method: 'POST',
      path: '/voice-connectors/{voiceConnectorId}/proxy-sessions',
      description:
        'Creates a proxy session on the specified Amazon Chime Voice Connector for the specified participant phone numbers.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        ParticipantPhoneNumbers: v.pipe(
          v.pipe(v.array(E164PhoneNumberSchema), v.length(2)),
          v.description('The participant phone numbers.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)),
            v.description('The name of the proxy session.'),
          ),
        ),
        ExpiryMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The number of minutes allowed for the proxy session.'),
          ),
        ),
        Capabilities: v.pipe(
          v.array(CapabilitySchema),
          v.description('The proxy session capabilities.'),
        ),
        NumberSelectionBehavior: v.optional(
          v.pipe(
            v.picklist(['PreferSticky', 'AvoidSticky']),
            v.description(
              'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
            ),
          ),
        ),
        GeoMatchLevel: v.optional(
          v.pipe(
            v.picklist(['Country', 'AreaCode']),
            v.description(
              'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
            ),
          ),
        ),
        GeoMatchParams: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Country: v.intersect([
                  CountrySchema,
                  v.pipe(v.any(), v.description('The country.')),
                ]),
                AreaCode: v.intersect([
                  AreaCodeSchema,
                  v.pipe(v.any(), v.description('The area code.')),
                ]),
              }),
            ),
            v.description(
              'The country and area code for a proxy phone number in a proxy phone session.',
            ),
          ),
        ),
      }),
    )
    .output(CreateProxySessionResponseSchema),
  getAccountsAccountIdRooms: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/rooms',
      description:
        'Lists the room details for the specified Amazon Chime Enterprise account. Optionally, filter the results by a member ID (user ID or bot ID) to see a list of rooms that the member belongs to.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'member-id': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRoomsResponseSchema),
  postAccountsAccountIdRooms: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/rooms',
      description: 'Creates a chat room for the specified Amazon Chime Enterprise account.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.pipe(v.string(), v.description('The room name.')),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The idempotency token for the request.'),
          ),
        ),
      }),
    )
    .output(CreateRoomResponseSchema),
  getAccountsAccountIdRoomsRoomIdMemberships: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/rooms/{roomId}/memberships',
      description:
        "Lists the membership details for the specified room in an Amazon Chime Enterprise account, such as the members' IDs, email addresses, and names.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRoomMembershipsResponseSchema),
  postAccountsAccountIdRoomsRoomIdMemberships: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/rooms/{roomId}/memberships',
      description:
        'Adds a member to a chat room in an Amazon Chime Enterprise account. A member can be either a user or a bot. The member role designates whether the member is a chat room administrator or a general chat room member.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        MemberId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The Amazon Chime member ID (user ID or bot ID).'),
        ),
        Role: v.optional(
          v.pipe(v.picklist(['Administrator', 'Member']), v.description('The role of the member.')),
        ),
      }),
    )
    .output(CreateRoomMembershipResponseSchema),
  getSipMediaApplications: oc
    .route({
      method: 'GET',
      path: '/sip-media-applications',
      description: "Lists the SIP media applications under the administrator's AWS account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.maxCodePoints(65535))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSipMediaApplicationsResponseSchema),
  postSipMediaApplications: oc
    .route({
      method: 'POST',
      path: '/sip-media-applications',
      description: 'Creates a SIP media application.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsRegion: v.pipe(
          v.string(),
          v.description('The AWS Region assigned to the SIP media application.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The SIP media application name.'),
        ),
        Endpoints: v.pipe(
          v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
          v.description(
            'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
          ),
        ),
      }),
    )
    .output(CreateSipMediaApplicationResponseSchema),
  postSipMediaApplicationsSipMediaApplicationIdCalls: oc
    .route({
      method: 'POST',
      path: '/sip-media-applications/{sipMediaApplicationId}/calls',
      description:
        'Creates an outbound call to a phone number from the phone number specified in the request, and it invokes the endpoint of the specified <code>sipMediaApplicationId</code>.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        FromPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description(
            'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
          ),
        ),
        ToPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('The phone number that the service should call.'),
        ),
        SipHeaders: v.optional(
          v.pipe(
            v.record(v.string(), SensitiveStringSchema),
            v.description('The SIP headers added to an outbound call leg.'),
          ),
        ),
      }),
    )
    .output(CreateSipMediaApplicationCallResponseSchema),
  getSipRules: oc
    .route({
      method: 'GET',
      path: '/sip-rules',
      description: "Lists the SIP rules under the administrator's AWS account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sip-media-application': v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.maxCodePoints(65535))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSipRulesResponseSchema),
  postSipRules: oc
    .route({
      method: 'POST',
      path: '/sip-rules',
      description:
        'Creates a SIP rule which can be used to run a SIP media application as a target for a specific trigger type.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the SIP rule.'),
        ),
        TriggerType: v.pipe(
          v.picklist(['ToPhoneNumber', 'RequestUriHostname']),
          v.description(
            'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
          ),
        ),
        TriggerValue: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
          ),
        ),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables or disables a rule. You must disable rules before you can delete them.',
            ),
          ),
        ),
        TargetApplications: v.pipe(
          v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
          v.description(
            'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
          ),
        ),
      }),
    )
    .output(CreateSipRuleResponseSchema),
  postAccountsAccountIdUsersOperationCreate: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users#operation=create',
      description: 'Creates a user under the specified Amazon Chime account.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('create'),
        Username: v.optional(v.pipe(v.string(), v.description('The user name.'))),
        Email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.+@.+\..+/)),
            v.description("The user's email address."),
          ),
        ),
        UserType: v.optional(
          v.pipe(v.picklist(['PrivateUser', 'SharedDevice']), v.description('The user type.')),
        ),
      }),
    )
    .output(CreateUserResponseSchema),
  getVoiceConnectors: oc
    .route({
      method: 'GET',
      path: '/voice-connectors',
      description: "Lists the Amazon Chime Voice Connectors for the administrator's AWS account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListVoiceConnectorsResponseSchema),
  postVoiceConnectors: oc
    .route({
      method: 'POST',
      path: '/voice-connectors',
      description:
        "<p>Creates an Amazon Chime Voice Connector under the administrator's AWS account. You can choose to create an Amazon Chime Voice Connector in a specific AWS Region.</p> <p> Enabling <a>CreateVoiceConnectorRequest$RequireEncryption</a> configures your Amazon Chime Voice Connector to use TLS transport for SIP signaling and Secure RTP (SRTP) for media. Inbound calls use TLS transport, and unencrypted outbound calls are blocked. </p>",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector.'),
        ),
        AwsRegion: v.optional(
          v.pipe(
            v.picklist(['us-east-1', 'us-west-2']),
            v.description(
              ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
            ),
          ),
        ),
        RequireEncryption: v.pipe(
          v.boolean(),
          v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
        ),
      }),
    )
    .output(CreateVoiceConnectorResponseSchema),
  getVoiceConnectorGroups: oc
    .route({
      method: 'GET',
      path: '/voice-connector-groups',
      description:
        "Lists the Amazon Chime Voice Connector groups for the administrator's AWS account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListVoiceConnectorGroupsResponseSchema),
  postVoiceConnectorGroups: oc
    .route({
      method: 'POST',
      path: '/voice-connector-groups',
      description:
        "<p>Creates an Amazon Chime Voice Connector group under the administrator's AWS account. You can associate Amazon Chime Voice Connectors with the Amazon Chime Voice Connector group by including <code>VoiceConnectorItems</code> in the request.</p> <p>You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.</p>",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector group.'),
        ),
        VoiceConnectorItems: v.optional(
          v.pipe(
            v.array(VoiceConnectorItemSchema),
            v.description('The Amazon Chime Voice Connectors to route inbound calls to.'),
          ),
        ),
      }),
    )
    .output(CreateVoiceConnectorGroupResponseSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}',
      description:
        'Retrieves details for the specified Amazon Chime account, such as account type and supported licenses.',
      successDescription: 'Success',
    })
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetAccountResponseSchema),
  postAccountsAccountId: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}',
      description:
        'Updates account details for the specified Amazon Chime account. Currently, only account name and default license updates are supported for this action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('The new name for the specified Amazon Chime account.'),
          ),
        ),
        DefaultLicense: v.optional(
          v.pipe(
            v.picklist(['Basic', 'Plus', 'Pro', 'ProTrial']),
            v.description(
              'The default license applied when you add users to an Amazon Chime account.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateAccountResponseSchema),
  deleteAccountsAccountId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}',
      description:
        '<p>Deletes the specified Amazon Chime account. You must suspend all users before deleting <code>Team</code> account. You can use the <a>BatchSuspendUser</a> action to dodo.</p> <p>For <code>EnterpriseLWA</code> and <code>EnterpriseAD</code> accounts, you must release the claimed domains for your Amazon Chime account before deletion. As soon as you release the domain, all users under that account are suspended.</p> <p>Deleted accounts appear in your <code>Disabled</code> accounts list for 90 days. To restore deleted account from your <code>Disabled</code> accounts list, you must contact AWS Support.</p> <p>After 90 days, deleted accounts are permanently removed from your <code>Disabled</code> accounts list.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(DeleteAccountResponseSchema),
  getAppInstancesAppInstanceArn: oc
    .route({
      method: 'GET',
      path: '/app-instances/{appInstanceArn}',
      description: 'Returns the full details of an <code>AppInstance</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeAppInstanceResponseSchema),
  putAppInstancesAppInstanceArn: oc
    .route({
      method: 'PUT',
      path: '/app-instances/{appInstanceArn}',
      description: 'Updates <code>AppInstance</code> metadata.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The name that you want to change.'),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata that you want to change.'),
          ),
        ),
      }),
    )
    .output(UpdateAppInstanceResponseSchema),
  deleteAppInstancesAppInstanceArn: oc
    .route({
      method: 'DELETE',
      path: '/app-instances/{appInstanceArn}',
      description: 'Deletes an <code>AppInstance</code> and all associated data asynchronously.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: oc
    .route({
      method: 'GET',
      path: '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
      description: 'Returns the full details of an <code>AppInstanceAdmin</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceAdminArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeAppInstanceAdminResponseSchema),
  deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: oc
    .route({
      method: 'DELETE',
      path: '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
      description:
        'Demotes an <code>AppInstanceAdmin</code> to an <code>AppInstanceUser</code>. This action does not delete the user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceAdminArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getAppInstancesAppInstanceArnStreamingConfigurations: oc
    .route({
      method: 'GET',
      path: '/app-instances/{appInstanceArn}/streaming-configurations',
      description: 'Gets the streaming settings for an <code>AppInstance</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(GetAppInstanceStreamingConfigurationsResponseSchema),
  putAppInstancesAppInstanceArnStreamingConfigurations: oc
    .route({
      method: 'PUT',
      path: '/app-instances/{appInstanceArn}/streaming-configurations',
      description: 'The data streaming configurations of an <code>AppInstance</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        AppInstanceStreamingConfigurations: v.pipe(
          v.pipe(v.array(AppInstanceStreamingConfigurationSchema), v.minLength(1), v.maxLength(2)),
          v.description('The streaming configurations set for an <code>AppInstance</code>.'),
        ),
      }),
    )
    .output(PutAppInstanceStreamingConfigurationsResponseSchema),
  deleteAppInstancesAppInstanceArnStreamingConfigurations: oc
    .route({
      method: 'DELETE',
      path: '/app-instances/{appInstanceArn}/streaming-configurations',
      description: 'Deletes the streaming configurations of an <code>AppInstance</code>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getAppInstanceUsersAppInstanceUserArn: oc
    .route({
      method: 'GET',
      path: '/app-instance-users/{appInstanceUserArn}',
      description: 'Returns the full details of an <code>AppInstanceUser</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceUserArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeAppInstanceUserResponseSchema),
  putAppInstanceUsersAppInstanceUserArn: oc
    .route({
      method: 'PUT',
      path: '/app-instance-users/{appInstanceUserArn}',
      description:
        'Updates the details of an <code>AppInstanceUser</code>. You can update names and metadata.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceUserArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the <code>AppInstanceUser</code>.'),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata of the <code>AppInstanceUser</code>.'),
          ),
        ),
      }),
    )
    .output(UpdateAppInstanceUserResponseSchema),
  deleteAppInstanceUsersAppInstanceUserArn: oc
    .route({
      method: 'DELETE',
      path: '/app-instance-users/{appInstanceUserArn}',
      description: 'Deletes an <code>AppInstanceUser</code>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceUserArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getMeetingsMeetingIdAttendeesAttendeeId: oc
    .route({
      method: 'GET',
      path: '/meetings/{meetingId}/attendees/{attendeeId}',
      description:
        ' Gets the Amazon Chime SDK attendee details for a specified meeting ID and attendee ID. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetAttendeeResponseSchema),
  deleteMeetingsMeetingIdAttendeesAttendeeId: oc
    .route({
      method: 'DELETE',
      path: '/meetings/{meetingId}/attendees/{attendeeId}',
      description:
        'Deletes an attendee from the specified Amazon Chime SDK meeting and deletes their <code>JoinToken</code>. Attendees are automatically deleted when a Amazon Chime SDK meeting is deleted. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
  getChannelsChannelArn: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}',
      description:
        '<p>Returns the full details of a channel in an Amazon Chime <code>AppInstance</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelResponseSchema),
  putChannelsChannelArn: oc
    .route({
      method: 'PUT',
      path: '/channels/{channelArn}',
      description:
        "<p>Update a channel's attributes.</p> <p> <b>Restriction</b>: You can't change a channel's privacy. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The name of the channel.'),
        ),
        Mode: v.pipe(
          v.picklist(['UNRESTRICTED', 'RESTRICTED']),
          v.description('The mode of the update request.'),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata for the update request.'),
          ),
        ),
      }),
    )
    .output(UpdateChannelResponseSchema),
  deleteChannelsChannelArn: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channelArn}',
      description:
        '<p>Immediately makes a channel and its memberships inaccessible and marks them for deletion. This is an irreversible process.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getChannelsChannelArnBansMemberArn: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/bans/{memberArn}',
      description:
        '<p>Returns the full details of a channel ban.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelBanResponseSchema),
  deleteChannelsChannelArnBansMemberArn: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channelArn}/bans/{memberArn}',
      description:
        "<p>Removes a user from a channel's ban list.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getChannelsChannelArnMembershipsMemberArn: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/memberships/{memberArn}',
      description:
        "<p>Returns the full details of a user's channel membership.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelMembershipResponseSchema),
  deleteChannelsChannelArnMembershipsMemberArn: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channelArn}/memberships/{memberArn}',
      description:
        '<p>Removes a member from a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        memberArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getChannelsChannelArnMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/messages/{messageId}',
      description:
        '<p>Gets the full details of a channel message.</p> <note> <p>The x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetChannelMessageResponseSchema),
  putChannelsChannelArnMessagesMessageId: oc
    .route({
      method: 'PUT',
      path: '/channels/{channelArn}/messages/{messageId}',
      description:
        '<p>Updates the content of a message.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(4096)),
            v.description('The content of the message being updated.'),
          ),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata of the message being updated.'),
          ),
        ),
      }),
    )
    .output(UpdateChannelMessageResponseSchema),
  deleteChannelsChannelArnMessagesMessageId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channelArn}/messages/{messageId}',
      description:
        '<p>Deletes a channel message. Only admins can perform this action. Deletion makes messages inaccessible immediately. A background process deletes any revisions created by <code>UpdateChannelMessage</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  getChannelsChannelArnModeratorsChannelModeratorArn: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/moderators/{channelModeratorArn}',
      description:
        '<p>Returns the full details of a single ChannelModerator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        channelModeratorArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeChannelModeratorResponseSchema),
  deleteChannelsChannelArnModeratorsChannelModeratorArn: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channelArn}/moderators/{channelModeratorArn}',
      description:
        '<p>Deletes a channel moderator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        channelModeratorArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    ),
  getAccountsAccountIdBotsBotIdEventsConfiguration: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/bots/{botId}/events-configuration',
      description:
        'Gets details for an events configuration that allows a bot to receive outgoing events, such as an HTTPS endpoint or Lambda function ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetEventsConfigurationResponseSchema),
  putAccountsAccountIdBotsBotIdEventsConfiguration: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountId}/bots/{botId}/events-configuration',
      description:
        'Creates an events configuration that allows a bot to receive outgoing events sent by Amazon Chime. Choose either an HTTPS endpoint or a Lambda function ARN. For more information, see <a>Bot</a>.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        OutboundEventsHTTPSEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTPS endpoint that allows the bot to receive outgoing events.'),
          ),
        ),
        LambdaFunctionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('Lambda function ARN that allows the bot to receive outgoing events.'),
          ),
        ),
      }),
    )
    .output(PutEventsConfigurationResponseSchema),
  deleteAccountsAccountIdBotsBotIdEventsConfiguration: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/bots/{botId}/events-configuration',
      description: 'Deletes the events configuration that allows a bot to receive outgoing events.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
  getMediaCapturePipelinesMediaPipelineId: oc
    .route({
      method: 'GET',
      path: '/media-capture-pipelines/{mediaPipelineId}',
      description: 'Gets an existing media capture pipeline.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        mediaPipelineId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetMediaCapturePipelineResponseSchema),
  deleteMediaCapturePipelinesMediaPipelineId: oc
    .route({
      method: 'DELETE',
      path: '/media-capture-pipelines/{mediaPipelineId}',
      description: 'Deletes the media capture pipeline.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        mediaPipelineId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
  getMeetingsMeetingId: oc
    .route({
      method: 'GET',
      path: '/meetings/{meetingId}',
      description:
        ' Gets the Amazon Chime SDK meeting details for the specified meeting ID. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetMeetingResponseSchema),
  deleteMeetingsMeetingId: oc
    .route({
      method: 'DELETE',
      path: '/meetings/{meetingId}',
      description:
        'Deletes the specified Amazon Chime SDK meeting. The operation deletes all attendees, disconnects all clients, and prevents new clients from joining the meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
  getPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/phone-numbers/{phoneNumberId}',
      description:
        'Retrieves details for the specified phone number ID, such as associations, capabilities, and product type.',
      successDescription: 'Success',
    })
    .input(v.object({ phoneNumberId: v.string() }))
    .output(GetPhoneNumberResponseSchema),
  postPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'POST',
      path: '/phone-numbers/{phoneNumberId}',
      description:
        '<p>Updates phone number details, such as product type or calling name, for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type or the calling name in one action.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        phoneNumberId: v.string(),
        ProductType: v.optional(
          v.pipe(
            v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
            v.description('The product type.'),
          ),
        ),
        CallingName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
            v.description('The outbound calling name associated with the phone number.'),
          ),
        ),
      }),
    )
    .output(UpdatePhoneNumberResponseSchema),
  deletePhoneNumbersPhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/phone-numbers/{phoneNumberId}',
      description:
        '<p>Moves the specified phone number into the <b>Deletion queue</b>. A phone number must be disassociated from any users or Amazon Chime Voice Connectors before it can be deleted.</p> <p>Deleted phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ phoneNumberId: v.string() })),
  getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
      description:
        'Gets the specified proxy session details for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        proxySessionId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetProxySessionResponseSchema),
  postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: oc
    .route({
      method: 'POST',
      path: '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
      description:
        'Updates the specified proxy session details, such as voice or SMS capabilities.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        proxySessionId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Capabilities: v.pipe(
          v.array(CapabilitySchema),
          v.description('The proxy session capabilities.'),
        ),
        ExpiryMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The number of minutes allowed for the proxy session.'),
          ),
        ),
      }),
    )
    .output(UpdateProxySessionResponseSchema),
  deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
      description:
        'Deletes the specified proxy session from the specified Amazon Chime Voice Connector.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        proxySessionId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  getAccountsAccountIdRoomsRoomId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/rooms/{roomId}',
      description:
        'Retrieves room details, such as the room name, for a room in an Amazon Chime Enterprise account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetRoomResponseSchema),
  postAccountsAccountIdRoomsRoomId: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/rooms/{roomId}',
      description:
        'Updates room details, such as the room name, for a room in an Amazon Chime Enterprise account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.optional(v.pipe(v.string(), v.description('The room name.'))),
      }),
    )
    .output(UpdateRoomResponseSchema),
  deleteAccountsAccountIdRoomsRoomId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/rooms/{roomId}',
      description: 'Deletes a chat room in an Amazon Chime Enterprise account.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
  postAccountsAccountIdRoomsRoomIdMembershipsMemberId: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
      description:
        'Updates room membership details, such as the member role, for a room in an Amazon Chime Enterprise account. The member role designates whether the member is a chat room administrator or a general chat room member. The member role can be updated only for user IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        memberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Role: v.optional(
          v.pipe(v.picklist(['Administrator', 'Member']), v.description('The role of the member.')),
        ),
      }),
    )
    .output(UpdateRoomMembershipResponseSchema),
  deleteAccountsAccountIdRoomsRoomIdMembershipsMemberId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
      description: 'Removes a member from a chat room in an Amazon Chime Enterprise account.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        memberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
  getSipMediaApplicationsSipMediaApplicationId: oc
    .route({
      method: 'GET',
      path: '/sip-media-applications/{sipMediaApplicationId}',
      description:
        'Retrieves the information for a SIP media application, including name, AWS Region, and endpoints.',
      successDescription: 'Success',
    })
    .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetSipMediaApplicationResponseSchema),
  putSipMediaApplicationsSipMediaApplicationId: oc
    .route({
      method: 'PUT',
      path: '/sip-media-applications/{sipMediaApplicationId}',
      description: 'Updates the details of the specified SIP media application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The new name for the specified SIP media application.'),
          ),
        ),
        Endpoints: v.optional(
          v.pipe(
            v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
            v.description('The new set of endpoints for the specified SIP media application.'),
          ),
        ),
      }),
    )
    .output(UpdateSipMediaApplicationResponseSchema),
  deleteSipMediaApplicationsSipMediaApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/sip-media-applications/{sipMediaApplicationId}',
      description: 'Deletes a SIP media application.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getSipRulesSipRuleId: oc
    .route({
      method: 'GET',
      path: '/sip-rules/{sipRuleId}',
      description:
        'Retrieves the details of a SIP rule, such as the rule ID, name, triggers, and target endpoints.',
      successDescription: 'Success',
    })
    .input(v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetSipRuleResponseSchema),
  putSipRulesSipRuleId: oc
    .route({
      method: 'PUT',
      path: '/sip-rules/{sipRuleId}',
      description: 'Updates the details of the specified SIP rule.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The new name for the specified SIP rule.'),
        ),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('The new value specified to indicate whether the rule is disabled.'),
          ),
        ),
        TargetApplications: v.optional(
          v.pipe(
            v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
            v.description('The new value of the list of target applications.'),
          ),
        ),
      }),
    )
    .output(UpdateSipRuleResponseSchema),
  deleteSipRulesSipRuleId: oc
    .route({
      method: 'DELETE',
      path: '/sip-rules/{sipRuleId}',
      description: 'Deletes a SIP rule. You must disable a SIP rule before you can delete it.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getVoiceConnectorsVoiceConnectorId: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}',
      description:
        'Retrieves details for the specified Amazon Chime Voice Connector, such as timestamps,name, outbound host, and encryption requirements.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorResponseSchema),
  putVoiceConnectorsVoiceConnectorId: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}',
      description: 'Updates details for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector.'),
        ),
        RequireEncryption: v.pipe(
          v.boolean(),
          v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
        ),
      }),
    )
    .output(UpdateVoiceConnectorResponseSchema),
  deleteVoiceConnectorsVoiceConnectorId: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}',
      description:
        'Deletes the specified Amazon Chime Voice Connector. Any phone numbers associated with the Amazon Chime Voice Connector must be disassociated from it before it can be deleted.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
      description:
        'Gets the emergency calling configuration details for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorEmergencyCallingConfigurationResponseSchema),
  putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
      description:
        'Puts emergency calling configuration details to the specified Amazon Chime Voice Connector, such as emergency phone numbers and calling countries. Origination and termination settings must be enabled for the Amazon Chime Voice Connector before emergency calling can be configured.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        EmergencyCallingConfiguration: v.pipe(
          v.partial(
            v.object({
              DNIS: v.intersect([
                DNISEmergencyCallingConfigurationListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorEmergencyCallingConfigurationResponseSchema),
  deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
      description:
        'Deletes the emergency calling configuration details from the specified Amazon Chime Voice Connector.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getVoiceConnectorGroupsVoiceConnectorGroupId: oc
    .route({
      method: 'GET',
      path: '/voice-connector-groups/{voiceConnectorGroupId}',
      description:
        ' Retrieves details for the specified Amazon Chime Voice Connector group, such as timestamps,name, and associated <code>VoiceConnectorItems</code>.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorGroupResponseSchema),
  putVoiceConnectorGroupsVoiceConnectorGroupId: oc
    .route({
      method: 'PUT',
      path: '/voice-connector-groups/{voiceConnectorGroupId}',
      description:
        'Updates details of the specified Amazon Chime Voice Connector group, such as the name and Amazon Chime Voice Connector priority ranking.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector group.'),
        ),
        VoiceConnectorItems: v.pipe(
          v.array(VoiceConnectorItemSchema),
          v.description('The <code>VoiceConnectorItems</code> to associate with the group.'),
        ),
      }),
    )
    .output(UpdateVoiceConnectorGroupResponseSchema),
  deleteVoiceConnectorGroupsVoiceConnectorGroupId: oc
    .route({
      method: 'DELETE',
      path: '/voice-connector-groups/{voiceConnectorGroupId}',
      description:
        'Deletes the specified Amazon Chime Voice Connector group. Any <code>VoiceConnectorItems</code> and phone numbers associated with the group must be removed before it can be deleted.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getVoiceConnectorsVoiceConnectorIdOrigination: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/origination',
      description:
        'Retrieves origination setting details for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorOriginationResponseSchema),
  putVoiceConnectorsVoiceConnectorIdOrigination: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}/origination',
      description:
        '<p>Adds origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off origination settings.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Origination: v.pipe(
          v.partial(
            v.object({
              Routes: v.intersect([
                OriginationRouteListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
                  ),
                ),
              ]),
              Disabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorOriginationResponseSchema),
  deleteVoiceConnectorsVoiceConnectorIdOrigination: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}/origination',
      description:
        '<p>Deletes the origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the origination settings.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
      description:
        'Gets the proxy configuration details for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetVoiceConnectorProxyResponseSchema),
  putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
      description:
        'Puts the specified proxy configuration to the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        DefaultSessionExpiryMinutes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The default number of minutes allowed for proxy sessions.'),
        ),
        PhoneNumberPoolCountries: v.pipe(
          v.pipe(v.array(CountrySchema), v.minLength(1), v.maxLength(100)),
          v.description('The countries for proxy phone numbers to be selected from.'),
        ),
        FallBackPhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
            v.description('The phone number to route calls to after a proxy session expires.'),
          ),
        ),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
            ),
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorProxyResponseSchema),
  deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
      description:
        'Deletes the proxy configuration from the specified Amazon Chime Voice Connector.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  getVoiceConnectorsVoiceConnectorIdStreamingConfiguration: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/streaming-configuration',
      description:
        'Retrieves the streaming configuration details for the specified Amazon Chime Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorStreamingConfigurationResponseSchema),
  putVoiceConnectorsVoiceConnectorIdStreamingConfiguration: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}/streaming-configuration',
      description:
        'Adds a streaming configuration for the specified Amazon Chime Voice Connector. The streaming configuration specifies whether media streaming is enabled for sending to Kinesis. It also sets the retention period, in hours, for the Amazon Kinesis data.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        StreamingConfiguration: v.pipe(
          v.partial(
            v.object({
              DataRetentionInHours: v.intersect([
                DataRetentionInHoursSchema,
                v.pipe(
                  v.any(),
                  v.description('The retention period, in hours, for the Amazon Kinesis data.'),
                ),
              ]),
              Disabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('When true, media streaming to Amazon Kinesis is turned off.'),
                ),
              ]),
              StreamingNotificationTargets: v.intersect([
                StreamingNotificationTargetListSchema,
                v.pipe(v.any(), v.description('The streaming notification targets.')),
              ]),
            }),
          ),
          v.description(
            'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorStreamingConfigurationResponseSchema),
  deleteVoiceConnectorsVoiceConnectorIdStreamingConfiguration: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}/streaming-configuration',
      description:
        'Deletes the streaming configuration for the specified Amazon Chime Voice Connector.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  getVoiceConnectorsVoiceConnectorIdTermination: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/termination',
      description:
        'Retrieves termination setting details for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorTerminationResponseSchema),
  putVoiceConnectorsVoiceConnectorIdTermination: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}/termination',
      description:
        '<p>Adds termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off termination settings.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Termination: v.pipe(
          v.partial(
            v.object({
              CpsLimit: v.intersect([
                CpsLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The limit on calls per second. Max value based on account service quota. Default value of 1.',
                  ),
                ),
              ]),
              DefaultPhoneNumber: v.intersect([
                E164PhoneNumberSchema,
                v.pipe(v.any(), v.description('The default caller ID phone number.')),
              ]),
              CallingRegions: v.intersect([
                CallingRegionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
                  ),
                ),
              ]),
              CidrAllowedList: v.intersect([
                StringListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IP addresses allowed to make calls, in CIDR format. Required.',
                  ),
                ),
              ]),
              Disabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When termination settings are disabled, outbound calls can not be made.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorTerminationResponseSchema),
  deleteVoiceConnectorsVoiceConnectorIdTermination: oc
    .route({
      method: 'DELETE',
      path: '/voice-connectors/{voiceConnectorId}/termination',
      description:
        '<p>Deletes the termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the termination settings.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDelete: oc
    .route({
      method: 'POST',
      path: '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=delete',
      description:
        'Deletes the specified SIP credentials used by your equipment to authenticate during call termination.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('delete'),
        Usernames: v.pipe(
          v.array(SensitiveStringSchema),
          v.description(
            'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          ),
        ),
      }),
    ),
  getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArn: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}#scope=app-instance-user-membership&app-instance-user-arn',
      description:
        '<p> Returns the details of a channel based on the membership of the specified <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'app-instance-user-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        scope: v.literal('app-instance-user-membership'),
      }),
    )
    .output(DescribeChannelMembershipForAppInstanceUserResponseSchema),
  getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArn: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}#scope=app-instance-user-moderated-channel&app-instance-user-arn',
      description:
        '<p>Returns the full details of a channel moderated by the specified <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'app-instance-user-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        scope: v.literal('app-instance-user-moderated-channel'),
      }),
    )
    .output(DescribeChannelModeratedByAppInstanceUserResponseSchema),
  postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumber: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users/{userId}#operation=disassociate-phone-number',
      description:
        'Disassociates the primary provisioned phone number from the specified Amazon Chime user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        operation: v.literal('disassociate-phone-number'),
      }),
    )
    .output(DisassociatePhoneNumberFromUserResponseSchema),
  postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/voice-connectors/{voiceConnectorId}#operation=disassociate-phone-numbers',
      description:
        'Disassociates the specified phone numbers from the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('disassociate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorResponseSchema),
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/voice-connector-groups/{voiceConnectorGroupId}#operation=disassociate-phone-numbers',
      description:
        'Disassociates the specified phone numbers from the specified Amazon Chime Voice Connector group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('disassociate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema),
  postAccountsAccountIdOperationDisassociateSigninDelegateGroups: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}#operation=disassociate-signin-delegate-groups',
      description:
        'Disassociates the specified sign-in delegate groups from the specified Amazon Chime account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('disassociate-signin-delegate-groups'),
        GroupNames: v.pipe(
          v.pipe(v.array(StringSchema), v.minLength(1)),
          v.description('The sign-in delegate group names.'),
        ),
      }),
    )
    .output(DisassociateSigninDelegateGroupsFromAccountResponseSchema),
  getAccountsAccountIdSettings: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/settings',
      description:
        'Retrieves account settings for the specified Amazon Chime account ID, such as remote control and dialout settings. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>. ',
      successDescription: 'Success',
    })
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetAccountSettingsResponseSchema),
  putAccountsAccountIdSettings: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountId}/settings',
      description:
        'Updates the settings for the specified Amazon Chime account. You can update settings for remote control of shared screens, or for the dial-out option. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        AccountSettings: v.pipe(
          v.partial(
            v.object({
              DisableRemoteControl: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Setting that stops or starts remote control of shared screens during meetings.',
                  ),
                ),
              ]),
              EnableDialOut: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
          ),
        ),
      }),
    )
    .output(UpdateAccountSettingsResponseSchema),
  getAppInstancesAppInstanceArnRetentionSettings: oc
    .route({
      method: 'GET',
      path: '/app-instances/{appInstanceArn}/retention-settings',
      description: 'Gets the retention settings for an <code>AppInstance</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(GetAppInstanceRetentionSettingsResponseSchema),
  putAppInstancesAppInstanceArnRetentionSettings: oc
    .route({
      method: 'PUT',
      path: '/app-instances/{appInstanceArn}/retention-settings',
      description:
        'Sets the amount of time in days that a given <code>AppInstance</code> retains data.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appInstanceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        AppInstanceRetentionSettings: v.pipe(
          v.partial(
            v.object({
              ChannelRetentionSettings: v.intersect([
                ChannelRetentionSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description('The length of time in days to retain the messages in a channel.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The details of the data-retention settings for an <code>AppInstance</code>.',
          ),
        ),
      }),
    )
    .output(PutAppInstanceRetentionSettingsResponseSchema),
  getAccountsAccountIdBotsBotId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/bots/{botId}',
      description:
        'Retrieves details for the specified bot, such as bot email address, bot type, status, and display name.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetBotResponseSchema),
  postAccountsAccountIdBotsBotId: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/bots/{botId}',
      description:
        'Updates the status of the specified bot, such as starting or stopping the bot from running in your Amazon Chime Enterprise account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When true, stops the specified bot from running in your account.'),
          ),
        ),
      }),
    )
    .output(UpdateBotResponseSchema),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      description:
        "Retrieves global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings.",
      successDescription: 'Success',
    })
    .output(GetGlobalSettingsResponseSchema),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      description:
        "Updates global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          BusinessCalling: v.pipe(
            v.partial(
              v.object({
                CdrBucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon S3 bucket designated for call detail record storage.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
            ),
          ),
          VoiceConnector: v.pipe(
            v.partial(
              v.object({
                CdrBucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon S3 bucket designated for call detail record storage.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
            ),
          ),
        }),
      ),
    ),
  getEndpointsMessagingSession: oc
    .route({
      method: 'GET',
      path: '/endpoints/messaging-session',
      description: 'The details of the endpoint for the messaging session.',
      successDescription: 'Success',
    })
    .output(GetMessagingSessionEndpointResponseSchema),
  getPhoneNumberOrdersPhoneNumberOrderId: oc
    .route({
      method: 'GET',
      path: '/phone-number-orders/{phoneNumberOrderId}',
      description:
        'Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        phoneNumberOrderId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetPhoneNumberOrderResponseSchema),
  getSettingsPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/settings/phone-number',
      description:
        "Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name.",
      successDescription: 'Success',
    })
    .output(GetPhoneNumberSettingsResponseSchema),
  putSettingsPhoneNumber: oc
    .route({
      method: 'PUT',
      path: '/settings/phone-number',
      description:
        "Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        CallingName: v.pipe(
          v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
          v.description('The default outbound calling name for the account.'),
        ),
      }),
    ),
  getAccountsAccountIdRetentionSettings: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/retention-settings',
      description:
        ' Gets the retention settings for the specified Amazon Chime Enterprise account. For more information about retention settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/chat-retention.html">Managing Chat Retention Policies</a> in the <i>Amazon Chime Administration Guide</i>. ',
      successDescription: 'Success',
    })
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetRetentionSettingsResponseSchema),
  putAccountsAccountIdRetentionSettings: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountId}/retention-settings',
      description:
        '<p> Puts retention settings for the specified Amazon Chime Enterprise account. We recommend using AWS CloudTrail to monitor usage of this API for your account. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ag/cloudtrail.html">Logging Amazon Chime API Calls with AWS CloudTrail</a> in the <i>Amazon Chime Administration Guide</i>.</p> <p> To turn off existing retention settings, remove the number of days from the corresponding <b>RetentionDays</b> field in the <b>RetentionSettings</b> object. For more information about retention settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/chat-retention.html">Managing Chat Retention Policies</a> in the <i>Amazon Chime Administration Guide</i>.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        RetentionSettings: v.pipe(
          v.partial(
            v.object({
              RoomRetentionSettings: v.intersect([
                RoomRetentionSettingsSchema,
                v.pipe(v.any(), v.description('The chat room retention settings.')),
              ]),
              ConversationRetentionSettings: v.intersect([
                ConversationRetentionSettingsSchema,
                v.pipe(v.any(), v.description('The chat conversation retention settings.')),
              ]),
            }),
          ),
          v.description(
            'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
          ),
        ),
      }),
    )
    .output(PutRetentionSettingsResponseSchema),
  getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: oc
    .route({
      method: 'GET',
      path: '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
      description: 'Returns the logging configuration for the specified SIP media application.',
      successDescription: 'Success',
    })
    .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetSipMediaApplicationLoggingConfigurationResponseSchema),
  putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: oc
    .route({
      method: 'PUT',
      path: '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
      description: 'Updates the logging configuration for the specified SIP media application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        SipMediaApplicationLoggingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnableSipMediaApplicationMessageLogs: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enables application message logs for the SIP media application.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Logging configuration of the SIP media application.'),
          ),
        ),
      }),
    )
    .output(PutSipMediaApplicationLoggingConfigurationResponseSchema),
  getAccountsAccountIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/users/{userId}',
      description:
        '<p>Retrieves details for the specified user ID, such as primary email address, license type,and personal meeting PIN.</p> <p> To retrieve user details with an email address instead of a user ID, use the <a>ListUsers</a> action, and then filter by email address. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetUserResponseSchema),
  postAccountsAccountIdUsersUserId: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users/{userId}',
      description:
        'Updates user details for a specified user ID. Currently, only <code>LicenseType</code> updates are supported for this action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        LicenseType: v.optional(
          v.pipe(
            v.picklist(['Basic', 'Plus', 'Pro', 'ProTrial']),
            v.description(
              'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
            ),
          ),
        ),
        UserType: v.optional(
          v.pipe(v.picklist(['PrivateUser', 'SharedDevice']), v.description('The user type.')),
        ),
        AlexaForBusinessMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                IsAlexaForBusinessEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Starts or stops Alexa for Business.')),
                ]),
                AlexaForBusinessRoomArn: v.intersect([
                  SensitiveStringSchema,
                  v.pipe(v.any(), v.description('The ARN of the room resource.')),
                ]),
              }),
            ),
            v.description(
              'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateUserResponseSchema),
  getAccountsAccountIdUsersUserIdSettings: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/users/{userId}/settings',
      description:
        'Retrieves settings for the specified user ID, such as any associated phone number settings.',
      successDescription: 'Success',
    })
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .output(GetUserSettingsResponseSchema),
  putAccountsAccountIdUsersUserIdSettings: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountId}/users/{userId}/settings',
      description: 'Updates the settings for the specified user, such as phone number settings.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        UserSettings: v.pipe(
          v.partial(
            v.object({
              Telephony: v.intersect([
                TelephonySettingsSchema,
                v.pipe(v.any(), v.description('The telephony settings associated with the user.')),
              ]),
            }),
          ),
          v.description(
            'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
          ),
        ),
      }),
    ),
  getVoiceConnectorsVoiceConnectorIdLoggingConfiguration: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/logging-configuration',
      description:
        'Retrieves the logging configuration details for the specified Amazon Chime Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorLoggingConfigurationResponseSchema),
  putVoiceConnectorsVoiceConnectorIdLoggingConfiguration: oc
    .route({
      method: 'PUT',
      path: '/voice-connectors/{voiceConnectorId}/logging-configuration',
      description:
        'Adds a logging configuration for the specified Amazon Chime Voice Connector. The logging configuration specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        LoggingConfiguration: v.pipe(
          v.partial(
            v.object({
              EnableSIPLogs: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Boolean that enables SIP message logs to Amazon CloudWatch logs.'),
                ),
              ]),
              EnableMediaMetricLogs: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorLoggingConfigurationResponseSchema),
  getVoiceConnectorsVoiceConnectorIdTerminationHealth: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/termination/health',
      description:
        'Retrieves information about the last time a SIP <code>OPTIONS</code> ping was received from your SIP infrastructure for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorTerminationHealthResponseSchema),
  postAccountsAccountIdUsersOperationAdd: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users#operation=add',
      description:
        'Sends email to a maximum of 50 users, inviting them to the specified Amazon Chime <code>Team</code> account. Only <code>Team</code> account types are currently supported for this action.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('add'),
        UserEmailList: v.pipe(
          v.pipe(v.array(EmailAddressSchema), v.maxLength(50)),
          v.description('The user email addresses to which to send the email invitation.'),
        ),
        UserType: v.optional(
          v.pipe(v.picklist(['PrivateUser', 'SharedDevice']), v.description('The user type.')),
        ),
      }),
    )
    .output(InviteUsersResponseSchema),
  getAppInstanceUsersAppInstanceArn: oc
    .route({
      method: 'GET',
      path: '/app-instance-users#app-instance-arn',
      description:
        'List all <code>AppInstanceUsers</code> created under a single <code>AppInstance</code>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'app-instance-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAppInstanceUsersResponseSchema),
  getMeetingsMeetingIdAttendeesAttendeeIdTags: oc
    .route({
      method: 'GET',
      path: '/meetings/{meetingId}/attendees/{attendeeId}/tags',
      description: 'Lists the tags applied to an Amazon Chime SDK attendee resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(ListAttendeeTagsResponseSchema),
  getChannelsScopeAppInstanceUserMemberships: oc
    .route({
      method: 'GET',
      path: '/channels#scope=app-instance-user-memberships',
      description:
        '<p> Lists all channels that a particular <code>AppInstanceUser</code> is a part of. Only an <code>AppInstanceAdmin</code> can call the API with a user ARN that is not their own. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'app-instance-user-arn': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        scope: v.literal('app-instance-user-memberships'),
      }),
    )
    .output(ListChannelMembershipsForAppInstanceUserResponseSchema),
  getChannelsChannelArnMessages: oc
    .route({
      method: 'GET',
      path: '/channels/{channelArn}/messages',
      description:
        '<p>List all the messages in a channel. Returns a paginated list of <code>ChannelMessages</code>. By default, sorted by creation timestamp in descending order.</p> <note> <p>Redacted messages appear in the results as empty, since they are only redacted, not deleted. Deleted messages do not appear in the results. This action always returns the latest version of an edited message.</p> <p>Also, the x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        'sort-order': v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        'not-before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'not-after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelMessagesResponseSchema),
  postChannelsChannelArnMessages: oc
    .route({
      method: 'POST',
      path: '/channels/{channelArn}/messages',
      description:
        '<p>Sends a message to a particular channel that the member is a part of.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> <p>Also, <code>STANDARD</code> messages can contain 4KB of data and the 1KB of metadata. <code>CONTROL</code> messages can contain 30 bytes of data and no metadata.</p> </note>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        Content: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1)),
          v.description('The content of the message.'),
        ),
        Type: v.pipe(
          v.picklist(['STANDARD', 'CONTROL']),
          v.description('The type of message, <code>STANDARD</code> or <code>CONTROL</code>.'),
        ),
        Persistence: v.pipe(
          v.picklist(['PERSISTENT', 'NON_PERSISTENT']),
          v.description(
            'Boolean that controls whether the message is persisted on the back end. Required.',
          ),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The optional metadata for each message.'),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The <code>Idempotency</code> token for each client request.'),
        ),
      }),
    )
    .output(SendChannelMessageResponseSchema),
  getChannelsAppInstanceArn: oc
    .route({
      method: 'GET',
      path: '/channels#app-instance-arn',
      description:
        '<p>Lists all Channels created under a single Chime App as a paginated list. You can specify filters to narrow results.</p> <p class="title"> <b>Functionality &amp; restrictions</b> </p> <ul> <li> <p>Use privacy = <code>PUBLIC</code> to retrieve all public channels in the account.</p> </li> <li> <p>Only an <code>AppInstanceAdmin</code> can set privacy = <code>PRIVATE</code> to list the private channels in an account.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'app-instance-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        privacy: v.optional(v.picklist(['PUBLIC', 'PRIVATE'])),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema),
  getChannelsScopeAppInstanceUserModeratedChannels: oc
    .route({
      method: 'GET',
      path: '/channels#scope=app-instance-user-moderated-channels',
      description:
        '<p>A list of the channels moderated by an <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'app-instance-user-arn': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        scope: v.literal('app-instance-user-moderated-channels'),
      }),
    )
    .output(ListChannelsModeratedByAppInstanceUserResponseSchema),
  getMeetingsMeetingIdTags: oc
    .route({
      method: 'GET',
      path: '/meetings/{meetingId}/tags',
      description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(ListMeetingTagsResponseSchema),
  getPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/phone-numbers',
      description:
        'Lists the phone numbers for the specified Amazon Chime account, Amazon Chime user, Amazon Chime Voice Connector, or Amazon Chime Voice Connector group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        status: v.optional(
          v.picklist([
            'AcquireInProgress',
            'AcquireFailed',
            'Unassigned',
            'Assigned',
            'ReleaseInProgress',
            'DeleteInProgress',
            'ReleaseFailed',
            'DeleteFailed',
          ]),
        ),
        'product-type': v.optional(
          v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
        ),
        'filter-name': v.optional(
          v.picklist([
            'AccountId',
            'UserId',
            'VoiceConnectorId',
            'VoiceConnectorGroupId',
            'SipRuleId',
          ]),
        ),
        'filter-value': v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
        ),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListPhoneNumbersResponseSchema),
  getPhoneNumberCountriesProductType: oc
    .route({
      method: 'GET',
      path: '/phone-number-countries#product-type',
      description: 'Lists supported phone number countries.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'product-type': v.picklist([
          'BusinessCalling',
          'VoiceConnector',
          'SipMediaApplicationDialIn',
        ]),
      }),
    )
    .output(ListSupportedPhoneNumberCountriesResponseSchema),
  getTagsArn: oc
    .route({
      method: 'GET',
      path: '/tags#arn',
      description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  getVoiceConnectorsVoiceConnectorIdTerminationCredentials: oc
    .route({
      method: 'GET',
      path: '/voice-connectors/{voiceConnectorId}/termination/credentials',
      description: 'Lists the SIP credentials for the specified Amazon Chime Voice Connector.',
      successDescription: 'Success',
    })
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(ListVoiceConnectorTerminationCredentialsResponseSchema),
  postAccountsAccountIdUsersUserIdOperationLogout: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users/{userId}#operation=logout',
      description:
        'Logs out the specified user from all of the devices they are currently logged into.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('logout'),
      }),
    )
    .output(LogoutUserResponseSchema),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPut: oc
    .route({
      method: 'POST',
      path: '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=put',
      description:
        'Adds termination SIP credentials for the specified Amazon Chime Voice Connector.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('put'),
        Credentials: v.optional(
          v.pipe(v.array(CredentialSchema), v.description('The termination SIP credentials.')),
        ),
      }),
    ),
  postChannelsChannelArnMessagesMessageIdOperationRedact: oc
    .route({
      method: 'POST',
      path: '/channels/{channelArn}/messages/{messageId}#operation=redact',
      description:
        '<p>Redacts message content, but not metadata. The message exists in the back end, but the action returns null content, and the state shows as redacted.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        messageId: v.pipe(
          v.string(),
          v.regex(/[-_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        operation: v.literal('redact'),
      }),
    )
    .output(RedactChannelMessageResponseSchema),
  postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedact: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/conversations/{conversationId}/messages/{messageId}#operation=redact',
      description: 'Redacts the specified message from the specified Amazon Chime conversation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        conversationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        messageId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('redact'),
      }),
    )
    .output(RedactConversationMessageResponseSchema),
  postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedact: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/rooms/{roomId}/messages/{messageId}#operation=redact',
      description: 'Redacts the specified message from the specified Amazon Chime channel.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        messageId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('redact'),
      }),
    )
    .output(RedactRoomMessageResponseSchema),
  postAccountsAccountIdBotsBotIdOperationRegenerateSecurityToken: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/bots/{botId}#operation=regenerate-security-token',
      description: 'Regenerates the security token for a bot.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('regenerate-security-token'),
      }),
    )
    .output(RegenerateSecurityTokenResponseSchema),
  postAccountsAccountIdUsersUserIdOperationResetPersonalPin: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/users/{userId}#operation=reset-personal-pin',
      description:
        'Resets the personal meeting PIN for the specified user on an Amazon Chime account. Returns the <a>User</a> object with the updated personal meeting PIN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('reset-personal-pin'),
      }),
    )
    .output(ResetPersonalPINResponseSchema),
  postPhoneNumbersPhoneNumberIdOperationRestore: oc
    .route({
      method: 'POST',
      path: '/phone-numbers/{phoneNumberId}#operation=restore',
      description:
        'Moves a phone number from the <b>Deletion queue</b> back into the phone number <b>Inventory</b>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        phoneNumberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('restore'),
      }),
    )
    .output(RestorePhoneNumberResponseSchema),
  getSearchTypePhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/search#type=phone-numbers',
      description:
        'Searches for phone numbers that can be ordered. For US numbers, provide at least one of the following search filters: <code>AreaCode</code>, <code>City</code>, <code>State</code>, or <code>TollFreePrefix</code>. If you provide <code>City</code>, you must also provide <code>State</code>. Numbers outside the US only support the <code>PhoneNumberType</code> filter, which you must use.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'area-code': v.optional(v.string()),
        city: v.optional(v.string()),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
        state: v.optional(v.string()),
        'toll-free-prefix': v.optional(
          v.pipe(v.string(), v.regex(/^8(00|33|44|55|66|77|88)$/), v.codePoints(3)),
        ),
        'phone-number-type': v.optional(v.picklist(['Local', 'TollFree'])),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        type: v.literal('phone-numbers'),
      }),
    )
    .output(SearchAvailablePhoneNumbersResponseSchema),
  postMeetingsMeetingIdTranscriptionOperationStart: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/transcription#operation=start',
      description:
        '<p>Starts transcription for the specified <code>meetingId</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meeting-transcription.html"> Using Amazon Chime SDK live transcription </a> in the <i>Amazon Chime SDK Developer Guide</i>.</p> <p>If you specify an invalid configuration, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p> <important> <p>Amazon Chime SDK live transcription is powered by Amazon Transcribe. Use of Amazon Transcribe is subject to the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a>, including the terms specific to the AWS Machine Learning and Artificial Intelligence Services.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('start'),
        TranscriptionConfiguration: v.pipe(
          v.partial(
            v.object({
              EngineTranscribeSettings: v.intersect([
                EngineTranscribeSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transcription configuration settings passed to Amazon Transcribe.',
                  ),
                ),
              ]),
              EngineTranscribeMedicalSettings: v.intersect([
                EngineTranscribeMedicalSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transcription configuration settings passed to Amazon Transcribe Medical.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
          ),
        ),
      }),
    )
    .output(StartMeetingTranscriptionResponseSchema),
  postMeetingsMeetingIdTranscriptionOperationStop: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/transcription#operation=stop',
      description: 'Stops transcription for the specified <code>meetingId</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('stop'),
      }),
    )
    .output(StopMeetingTranscriptionResponseSchema),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=add',
      description: 'Applies the specified tags to the specified Amazon Chime SDK attendee.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('add'),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    ),
  postMeetingsMeetingIdTagsOperationAdd: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/tags#operation=add',
      description: 'Applies the specified tags to the specified Amazon Chime SDK meeting.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('add'),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    ),
  postTagsOperationTagResource: oc
    .route({
      method: 'POST',
      path: '/tags#operation=tag-resource',
      description: 'Applies the specified tags to the specified Amazon Chime SDK meeting resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        operation: v.literal('tag-resource'),
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The resource ARN.'),
        ),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    ),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=delete',
      description: 'Untags the specified tags from the specified Amazon Chime SDK attendee.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('delete'),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(10)),
          v.description('The tag keys.'),
        ),
      }),
    ),
  postMeetingsMeetingIdTagsOperationDelete: oc
    .route({
      method: 'POST',
      path: '/meetings/{meetingId}/tags#operation=delete',
      description: 'Untags the specified tags from the specified Amazon Chime SDK meeting.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('delete'),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag keys.'),
        ),
      }),
    ),
  postTagsOperationUntagResource: oc
    .route({
      method: 'POST',
      path: '/tags#operation=untag-resource',
      description:
        'Untags the specified tags from the specified Amazon Chime SDK meeting resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        operation: v.literal('untag-resource'),
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The resource ARN.'),
        ),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag keys.'),
        ),
      }),
    ),
  putChannelsChannelArnReadMarker: oc
    .route({
      method: 'PUT',
      path: '/channels/{channelArn}/readMarker',
      description:
        '<p>The details of the time when a user last read messages in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(UpdateChannelReadMarkerResponseSchema),
  postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId: oc
    .route({
      method: 'POST',
      path: '/sip-media-applications/{sipMediaApplicationId}/calls/{transactionId}',
      description:
        'Invokes the AWS Lambda function associated with the SIP media application and transaction ID in an update request. The Lambda function can then return a new set of actions.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        transactionId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Arguments: v.pipe(
          v.record(v.string(), SensitiveStringSchema),
          v.description(
            'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
          ),
        ),
      }),
    )
    .output(UpdateSipMediaApplicationCallResponseSchema),
  postEmergencyCallingAddress: oc
    .route({
      method: 'POST',
      path: '/emergency-calling/address',
      description:
        'Validates an address to be used for 911 calls made with Amazon Chime Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The AWS account ID.'),
        ),
        StreetNumber: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The address street number, such as <code>200</code> or <code>2121</code>.',
          ),
        ),
        StreetInfo: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address street information, such as <code>8th Avenue</code>.'),
        ),
        City: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address city, such as <code>Portland</code>.'),
        ),
        State: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address state, such as <code>ME</code>.'),
        ),
        Country: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address country, such as <code>US</code>. '),
        ),
        PostalCode: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address postal code, such as <code>04352</code>.'),
        ),
      }),
    )
    .output(ValidateE911AddressResponseSchema),
}
