import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociatePhoneNumberWithUserResponseSchema,
  AssociateSigninDelegateGroupsWithAccountResponseSchema,
  BatchCreateRoomMembershipResponseSchema,
  BatchSuspendUserResponseSchema,
  BatchUnsuspendUserResponseSchema,
  BatchUpdateUserResponseSchema,
  BooleanSchema,
  ConversationRetentionSettingsSchema,
  CreateAccountResponseSchema,
  CreateBotResponseSchema,
  CreateRoomMembershipResponseSchema,
  CreateRoomResponseSchema,
  CreateUserResponseSchema,
  DeleteAccountResponseSchema,
  DisassociatePhoneNumberFromUserResponseSchema,
  DisassociateSigninDelegateGroupsFromAccountResponseSchema,
  EmailAddressSchema,
  GetAccountResponseSchema,
  GetAccountSettingsResponseSchema,
  GetBotResponseSchema,
  GetEventsConfigurationResponseSchema,
  GetRetentionSettingsResponseSchema,
  GetRoomResponseSchema,
  GetUserResponseSchema,
  GetUserSettingsResponseSchema,
  InviteUsersResponseSchema,
  ListAccountsResponseSchema,
  ListBotsResponseSchema,
  ListRoomMembershipsResponseSchema,
  ListRoomsResponseSchema,
  ListUsersResponseSchema,
  LogoutUserResponseSchema,
  MembershipItemSchema,
  NonEmptyStringSchema,
  PutEventsConfigurationResponseSchema,
  PutRetentionSettingsResponseSchema,
  RedactConversationMessageResponseSchema,
  RedactRoomMessageResponseSchema,
  RegenerateSecurityTokenResponseSchema,
  ResetPersonalPINResponseSchema,
  RoomRetentionSettingsSchema,
  SensitiveStringSchema,
  SigninDelegateGroupSchema,
  StringSchema,
  TelephonySettingsSchema,
  UpdateAccountResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateBotResponseSchema,
  UpdateRoomMembershipResponseSchema,
  UpdateRoomResponseSchema,
  UpdateUserRequestItemSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumber: t.procedure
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
    .output(AssociatePhoneNumberWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationAssociateSigninDelegateGroups: t.procedure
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
    .output(AssociateSigninDelegateGroupsWithAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate: t.procedure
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
    .output(BatchCreateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationSuspend: t.procedure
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
    .output(BatchSuspendUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationUnsuspend: t.procedure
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
    .output(BatchUnsuspendUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'user-email': v.optional(v.pipe(v.string(), v.regex(/.+@.+\..+/))),
        'user-type': v.optional(v.picklist(['PrivateUser', 'SharedDevice'])),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        UpdateUserRequestItems: v.pipe(
          v.pipe(v.array(UpdateUserRequestItemSchema), v.maxLength(20)),
          v.description('The request containing the user IDs and details to update.'),
        ),
      }),
    )
    .output(BatchUpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          'user-email': v.pipe(v.string(), v.regex(/.+@.+\..+/)),
          'next-token': v.string(),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the Amazon Chime account.'),
        ),
      }),
    )
    .output(CreateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBots: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBots: t.procedure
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
    .output(CreateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRooms: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'member-id': v.optional(v.string()),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRoomsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRooms: t.procedure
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
    .output(CreateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRoomMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMemberships: t.procedure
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
    .output(CreateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationCreate: t.procedure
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
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountId: t.procedure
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
    .output(UpdateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(DeleteAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetEventsConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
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
    .output(PutEventsConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetRoomResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.optional(v.pipe(v.string(), v.description('The room name.'))),
      }),
    )
    .output(UpdateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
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
    .output(UpdateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        memberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumber: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        operation: v.literal('disassociate-phone-number'),
      }),
    )
    .output(DisassociatePhoneNumberFromUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationDisassociateSigninDelegateGroups: t.procedure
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
    .output(DisassociateSigninDelegateGroupsFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSettings: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetAccountSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdSettings: t.procedure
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
    .output(UpdateAccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotId: t.procedure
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
    .output(UpdateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRetentionSettings: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetRetentionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdRetentionSettings: t.procedure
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
    .output(PutRetentionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    )
    .output(GetUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserId: t.procedure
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
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .output(GetUserSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdUsersUserIdSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationAdd: t.procedure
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
    .output(InviteUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationLogout: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('logout'),
      }),
    )
    .output(LogoutUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        conversationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        messageId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('redact'),
      }),
    )
    .output(RedactConversationMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        messageId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('redact'),
      }),
    )
    .output(RedactRoomMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotIdOperationRegenerateSecurityToken: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('regenerate-security-token'),
      }),
    )
    .output(RegenerateSecurityTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationResetPersonalPin: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('reset-personal-pin'),
      }),
    )
    .output(ResetPersonalPINResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
