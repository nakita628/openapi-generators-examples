import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          userId: Schema.String,
          operation: Schema.Literal('associate-phone-number'),
          E164PhoneNumber: Schema.String.check(Schema.isPattern(/^\+?[1-9]\d{1,14}$/)).annotate({
            description: 'The phone number, in E.164 format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociatePhoneNumberWithUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationAssociateSigninDelegateGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('associate-signin-delegate-groups'),
          SigninDelegateGroups: Schema.Array(SigninDelegateGroupSchema).annotate({
            description: 'The sign-in delegate groups.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateSigninDelegateGroupsWithAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('batch-create'),
          MembershipItemList: Schema.Array(MembershipItemSchema)
            .check(Schema.isMaxLength(50))
            .annotate({ description: 'The list of membership items.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreateRoomMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('suspend'),
          UserIdList: Schema.Array(NonEmptyStringSchema)
            .check(Schema.isMaxLength(50))
            .annotate({ description: 'The request containing the user IDs to suspend.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchSuspendUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationUnsuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('unsuspend'),
          UserIdList: Schema.Array(NonEmptyStringSchema)
            .check(Schema.isMaxLength(50))
            .annotate({ description: 'The request containing the user IDs to unsuspend.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUnsuspendUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          'user-email': Schema.optionalKey(Schema.String.check(Schema.isPattern(/.+@.+\..+/))),
          'user-type': Schema.optionalKey(Schema.Literals(['PrivateUser', 'SharedDevice'])),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
          'next-token': Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          UpdateUserRequestItems: Schema.Array(UpdateUserRequestItemSchema)
            .check(Schema.isMaxLength(20))
            .annotate({
              description: 'The request containing the user IDs and details to update.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          'user-email': Schema.optionalKey(Schema.String.check(Schema.isPattern(/.+@.+\..+/))),
          'next-token': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime account.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          'next-token': Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          DisplayName: Schema.String.annotate({ description: 'The bot display name.' }),
          Domain: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
              description: 'The domain of the Amazon Chime Enterprise account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          'member-id': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          'next-token': Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRoomsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.String.annotate({ description: 'The room name.' }),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[-_a-zA-Z0-9]*/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The idempotency token for the request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          'next-token': Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRoomMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          MemberId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The Amazon Chime member ID (user ID or bot ID).',
          }),
          Role: Schema.optionalKey(
            Schema.Literals(['Administrator', 'Member']).annotate({
              description: 'The role of the member.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRoomMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('create'),
          Username: Schema.optionalKey(Schema.String.annotate({ description: 'The user name.' })),
          Email: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.+@.+\..+/)).annotate({
              description: "The user's email address.",
            }),
          ),
          UserType: Schema.optionalKey(
            Schema.Literals(['PrivateUser', 'SharedDevice']).annotate({
              description: 'The user type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The new name for the specified Amazon Chime account.' }),
          ),
          DefaultLicense: Schema.optionalKey(
            Schema.Literals(['Basic', 'Plus', 'Pro', 'ProTrial']).annotate({
              description:
                'The default license applied when you add users to an Amazon Chime account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          botId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEventsConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          botId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          OutboundEventsHTTPSEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTPS endpoint that allows the bot to receive outgoing events.',
            }),
          ),
          LambdaFunctionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Lambda function ARN that allows the bot to receive outgoing events.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutEventsConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          botId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRoomResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'The room name.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          memberId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Role: Schema.optionalKey(
            Schema.Literals(['Administrator', 'Member']).annotate({
              description: 'The role of the member.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRoomMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          memberId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          userId: Schema.String,
          operation: Schema.Literal('disassociate-phone-number'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociatePhoneNumberFromUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationDisassociateSigninDelegateGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('disassociate-signin-delegate-groups'),
          GroupNames: Schema.Array(StringSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The sign-in delegate group names.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateSigninDelegateGroupsFromAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAccountSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          AccountSettings: Schema.Struct({
            DisableRemoteControl: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Setting that stops or starts remote control of shared screens during meetings.',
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
            ),
            EnableDialOut: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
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
            ),
          }).annotate({
            description:
              'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAccountSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          botId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          botId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, stops the specified bot from running in your account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRetentionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRetentionSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdRetentionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          RetentionSettings: Schema.Struct({
            RoomRetentionSettings: Schema.optionalKey(
              (() => {
                const M0 = RoomRetentionSettingsSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The chat room retention settings.',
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
            ),
            ConversationRetentionSettings: Schema.optionalKey(
              (() => {
                const M0 = ConversationRetentionSettingsSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The chat conversation retention settings.',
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
            ),
          }).annotate({
            description:
              'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutRetentionSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          userId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          userId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          LicenseType: Schema.optionalKey(
            Schema.Literals(['Basic', 'Plus', 'Pro', 'ProTrial']).annotate({
              description:
                'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
            }),
          ),
          UserType: Schema.optionalKey(
            Schema.Literals(['PrivateUser', 'SharedDevice']).annotate({
              description: 'The user type.',
            }),
          ),
          AlexaForBusinessMetadata: Schema.optionalKey(
            Schema.Struct({
              IsAlexaForBusinessEnabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Starts or stops Alexa for Business.',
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              AlexaForBusinessRoomArn: Schema.optionalKey(
                (() => {
                  const M0 = SensitiveStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the room resource.',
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({
              description:
                'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetUserSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          userId: Schema.String,
          UserSettings: Schema.Struct({
            Telephony: Schema.optionalKey(
              (() => {
                const M0 = TelephonySettingsSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The telephony settings associated with the user.',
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
            ),
          }).annotate({
            description:
              'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('add'),
          UserEmailList: Schema.Array(EmailAddressSchema)
            .check(Schema.isMaxLength(50))
            .annotate({
              description: 'The user email addresses to which to send the email invitation.',
            }),
          UserType: Schema.optionalKey(
            Schema.Literals(['PrivateUser', 'SharedDevice']).annotate({
              description: 'The user type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InviteUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          userId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('logout'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogoutUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          conversationId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          messageId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('redact'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedactConversationMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          roomId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          messageId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('redact'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedactRoomMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotIdOperationRegenerateSecurityToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          botId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('regenerate-security-token'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegenerateSecurityTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationResetPersonalPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          userId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('reset-personal-pin'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetPersonalPINResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
