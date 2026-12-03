import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        accountId: z.string(),
        userId: z.string(),
        operation: z.literal('associate-phone-number'),
        E164PhoneNumber: z
          .string()
          .regex(/^\+?[1-9]\d{1,14}$/)
          .meta({ description: 'The phone number, in E.164 format.' }),
      }),
    )
    .output(AssociatePhoneNumberWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationAssociateSigninDelegateGroups: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        operation: z.literal('associate-signin-delegate-groups'),
        SigninDelegateGroups: z
          .array(SigninDelegateGroupSchema)
          .meta({ description: 'The sign-in delegate groups.' }),
      }),
    )
    .output(AssociateSigninDelegateGroupsWithAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        operation: z.literal('batch-create'),
        MembershipItemList: z
          .array(MembershipItemSchema)
          .max(50)
          .meta({ description: 'The list of membership items.' }),
      }),
    )
    .output(BatchCreateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationSuspend: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        operation: z.literal('suspend'),
        UserIdList: z
          .array(NonEmptyStringSchema)
          .max(50)
          .meta({ description: 'The request containing the user IDs to suspend.' }),
      }),
    )
    .output(BatchSuspendUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationUnsuspend: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        operation: z.literal('unsuspend'),
        UserIdList: z
          .array(NonEmptyStringSchema)
          .max(50)
          .meta({ description: 'The request containing the user IDs to unsuspend.' }),
      }),
    )
    .output(BatchUnsuspendUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        'user-email': z
          .string()
          .regex(/.+@.+\..+/)
          .exactOptional(),
        'user-type': z.enum(['PrivateUser', 'SharedDevice']).exactOptional(),
        'max-results': z.int().min(1).max(200).exactOptional(),
        'next-token': z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        UpdateUserRequestItems: z
          .array(UpdateUserRequestItemSchema)
          .max(20)
          .meta({ description: 'The request containing the user IDs and details to update.' }),
      }),
    )
    .output(BatchUpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccounts: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(100)
          .exactOptional(),
        'user-email': z
          .string()
          .regex(/.+@.+\..+/)
          .exactOptional(),
        'next-token': z.string().exactOptional(),
        'max-results': z.int().min(1).max(200).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(100)
          .meta({ description: 'The name of the Amazon Chime account.' }),
      }),
    )
    .output(CreateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBots: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        'max-results': z.int().min(1).max(99).exactOptional(),
        'next-token': z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBots: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        DisplayName: z.string().meta({ description: 'The bot display name.' }),
        Domain: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The domain of the Amazon Chime Enterprise account.' })
          .exactOptional(),
      }),
    )
    .output(CreateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRooms: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        'member-id': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        'next-token': z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRoomsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRooms: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        Name: z.string().meta({ description: 'The room name.' }),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({ description: 'The idempotency token for the request.' })
          .exactOptional(),
      }),
    )
    .output(CreateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        'max-results': z.int().min(1).max(99).exactOptional(),
        'next-token': z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRoomMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        MemberId: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The Amazon Chime member ID (user ID or bot ID).' }),
        Role: z
          .enum(['Administrator', 'Member'])
          .meta({ description: 'The role of the member.' })
          .exactOptional(),
      }),
    )
    .output(CreateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationCreate: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        operation: z.literal('create'),
        Username: z.string().meta({ description: 'The user name.' }).exactOptional(),
        Email: z
          .string()
          .regex(/.+@.+\..+/)
          .meta({ description: "The user's email address." })
          .exactOptional(),
        UserType: z
          .enum(['PrivateUser', 'SharedDevice'])
          .meta({ description: 'The user type.' })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/) }))
    .output(GetAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountId: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(100)
          .meta({ description: 'The new name for the specified Amazon Chime account.' })
          .exactOptional(),
        DefaultLicense: z
          .enum(['Basic', 'Plus', 'Pro', 'ProTrial'])
          .meta({
            description:
              'The default license applied when you add users to an Amazon Chime account.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/) }))
    .output(DeleteAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }))
    .output(GetEventsConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        botId: z.string().regex(/.*\S.*/),
        OutboundEventsHTTPSEndpoint: z
          .string()
          .meta({ description: 'HTTPS endpoint that allows the bot to receive outgoing events.' })
          .exactOptional(),
        LambdaFunctionArn: z
          .string()
          .meta({
            description: 'Lambda function ARN that allows the bot to receive outgoing events.',
          })
          .exactOptional(),
      }),
    )
    .output(PutEventsConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomId: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }))
    .output(GetRoomResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        Name: z.string().meta({ description: 'The room name.' }).exactOptional(),
      }),
    )
    .output(UpdateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomId: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        memberId: z.string().regex(/.*\S.*/),
        Role: z
          .enum(['Administrator', 'Member'])
          .meta({ description: 'The role of the member.' })
          .exactOptional(),
      }),
    )
    .output(UpdateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        memberId: z.string().regex(/.*\S.*/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumber: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        operation: z.literal('disassociate-phone-number'),
      }),
    )
    .output(DisassociatePhoneNumberFromUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationDisassociateSigninDelegateGroups: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        operation: z.literal('disassociate-signin-delegate-groups'),
        GroupNames: z
          .array(StringSchema)
          .min(1)
          .meta({ description: 'The sign-in delegate group names.' }),
      }),
    )
    .output(DisassociateSigninDelegateGroupsFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSettings: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/) }))
    .output(GetAccountSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdSettings: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        AccountSettings: z
          .object({
            DisableRemoteControl: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Setting that stops or starts remote control of shared screens during meetings.',
                  }),
              )
              .exactOptional(),
            EnableDialOut: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
          }),
      }),
    )
    .output(UpdateAccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotId: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }))
    .output(GetBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotId: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        botId: z.string().regex(/.*\S.*/),
        Disabled: z
          .boolean()
          .meta({ description: 'When true, stops the specified bot from running in your account.' })
          .exactOptional(),
      }),
    )
    .output(UpdateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRetentionSettings: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/) }))
    .output(GetRetentionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdRetentionSettings: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        RetentionSettings: z
          .object({
            RoomRetentionSettings: z
              .intersection(
                RoomRetentionSettingsSchema,
                z.any().meta({ description: 'The chat room retention settings.' }),
              )
              .exactOptional(),
            ConversationRetentionSettings: z
              .intersection(
                ConversationRetentionSettingsSchema,
                z.any().meta({ description: 'The chat conversation retention settings.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
          }),
      }),
    )
    .output(PutRetentionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserId: t.procedure
    .input(z.object({ accountId: z.string().regex(/.*\S.*/), userId: z.string().regex(/.*\S.*/) }))
    .output(GetUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserId: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        userId: z.string().regex(/.*\S.*/),
        LicenseType: z
          .enum(['Basic', 'Plus', 'Pro', 'ProTrial'])
          .meta({
            description:
              'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
          })
          .exactOptional(),
        UserType: z
          .enum(['PrivateUser', 'SharedDevice'])
          .meta({ description: 'The user type.' })
          .exactOptional(),
        AlexaForBusinessMetadata: z
          .object({
            IsAlexaForBusinessEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Starts or stops Alexa for Business.' }),
              )
              .exactOptional(),
            AlexaForBusinessRoomArn: z
              .intersection(
                SensitiveStringSchema,
                z.any().meta({ description: 'The ARN of the room resource.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(z.object({ accountId: z.string(), userId: z.string() }))
    .output(GetUserSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        UserSettings: z
          .object({
            Telephony: z
              .intersection(
                TelephonySettingsSchema,
                z.any().meta({ description: 'The telephony settings associated with the user.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationAdd: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        operation: z.literal('add'),
        UserEmailList: z
          .array(EmailAddressSchema)
          .max(50)
          .meta({ description: 'The user email addresses to which to send the email invitation.' }),
        UserType: z
          .enum(['PrivateUser', 'SharedDevice'])
          .meta({ description: 'The user type.' })
          .exactOptional(),
      }),
    )
    .output(InviteUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationLogout: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        userId: z.string().regex(/.*\S.*/),
        operation: z.literal('logout'),
      }),
    )
    .output(LogoutUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        conversationId: z.string().regex(/.*\S.*/),
        messageId: z.string().regex(/.*\S.*/),
        operation: z.literal('redact'),
      }),
    )
    .output(RedactConversationMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        roomId: z.string().regex(/.*\S.*/),
        messageId: z.string().regex(/.*\S.*/),
        operation: z.literal('redact'),
      }),
    )
    .output(RedactRoomMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotIdOperationRegenerateSecurityToken: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        botId: z.string().regex(/.*\S.*/),
        operation: z.literal('regenerate-security-token'),
      }),
    )
    .output(RegenerateSecurityTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationResetPersonalPin: t.procedure
    .input(
      z.object({
        accountId: z.string().regex(/.*\S.*/),
        userId: z.string().regex(/.*\S.*/),
        operation: z.literal('reset-personal-pin'),
      }),
    )
    .output(ResetPersonalPINResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
