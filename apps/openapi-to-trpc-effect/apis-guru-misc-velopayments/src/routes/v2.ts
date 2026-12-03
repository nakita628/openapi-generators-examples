import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateFundingAccountRequestV2Schema,
  FundingAccountResponseV2Schema,
  FundingAccountTypeV2Schema,
  InviteUserRequestSchema,
  ListFundingAccountsResponseV2Schema,
  ListSourceAccountResponseV2Schema,
  MFATypeSchema,
  PagedUserResponseSchema,
  PasswordRequestSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  PayorV2Schema,
  RegisterSmsRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  SourceAccountResponseV2Schema,
  SupportedCountriesResponseV2Schema,
  SupportedCurrencyResponseV2Schema,
  UserResponseSchema,
  UserStatusSchema,
  UserTypeSchema,
  ValidatePasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Currencies: t.procedure
    .output(Schema.toStandardSchemaV1(SupportedCurrencyResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FundingAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
          type: Schema.optionalKey(FundingAccountTypeV2Schema),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('accountName:asc')),
          ),
          sensitive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFundingAccountsResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FundingAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFundingAccountRequestV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FundingAccountsFundingAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fundingAccountId: Schema.String.check(Schema.isUUID()),
          sensitive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FundingAccountResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PayorsPayorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PayorV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourceAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          physicalAccountName: Schema.optionalKey(Schema.String),
          physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.String.check(
            Schema.isPattern(/[fundingRef|name|balance]+[:desc|:asc]/),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('fundingRef:asc'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSourceAccountResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourceAccountsSourceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceAccountResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SourceAccountsSourceAccountIdFundingRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAccountId: Schema.String.check(Schema.isUUID()),
          amount: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9999999999n),
            )
            .annotate({ description: 'Amount to fund, decimal implied' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SourceAccountsSourceAccountIdTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAccountId: Schema.String.check(Schema.isUUID()),
          amount: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9999999999n),
            )
            .annotate({ description: 'Amount to transfer, in minor units' }),
          currency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['USD'] }),
          toSourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
            description: "The 'to' source account id, which will be credited",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SupportedCountries: t.procedure
    .output(Schema.toStandardSchemaV1(SupportedCountriesResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(UserTypeSchema),
          status: Schema.optionalKey(UserStatusSchema),
          entityId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payeeType: Schema.optionalKey(PayeeTypeSchema),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('email:asc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersInvite: t.procedure
    .input(Schema.toStandardSchemaV1(InviteUserRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersRegistrationSms: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterSmsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersSelf: t.procedure.output(Schema.toStandardSchemaV1(UserResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersSelfMfaUnregister: t.procedure
    .input(Schema.toStandardSchemaV1(SelfMFATypeUnregisterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfPassword: t.procedure
    .input(Schema.toStandardSchemaV1(SelfUpdatePasswordRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfPasswordValidate: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ValidatePasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfUserDetailsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(PayeeUserSelfUpdateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdMfaUnregister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          mfaType: Schema.Literals(['YUBIKEY', 'TOTP']).annotate({
            description: 'The type of the MFA device',
            jsonSchemaExamples: ['TOTP'],
          }),
          verificationCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 6, {
                  expected: 'a string of 6 characters',
                }),
              ),
            ).annotate({
              description:
                "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
              jsonSchemaExamples: ['123456'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdRoleUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          roles: Schema.Array(Schema.String).annotate({
            description:
              '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
            jsonSchemaExamples: [['payor.admin']],
          }),
          verificationCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 6, {
                  expected: 'a string of 6 characters',
                }),
              ),
            ).annotate({
              description:
                "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
              jsonSchemaExamples: ['123456'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          tokenType: Schema.Literals(['INVITE_MFA_USER', 'MFA_REGISTRATION']).annotate({
            description: 'The type of the token to resend',
            jsonSchemaExamples: ['INVITE_MFA_USER'],
          }),
          verificationCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 6, {
                  expected: 'a string of 6 characters',
                }),
              ),
            ).annotate({
              description:
                "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
              jsonSchemaExamples: ['123456'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdUnlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdUserDetailsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description: 'the email address of the user',
              jsonSchemaExamples: ['foo@example.com'],
            }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          mfaType: Schema.optionalKey(MFATypeSchema),
          primaryContactNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
              description: 'The main contact number for the user\n',
              jsonSchemaExamples: ['11235555555'],
            }),
          ),
          secondaryContactNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
              description: 'The secondary contact number for the user\n',
              jsonSchemaExamples: ['11235555550'],
            }),
          ),
          smsNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
              description:
                'The phone number of a device that the user can receive sms messages on\n',
              jsonSchemaExamples: ['11235555555'],
            }),
          ),
          verificationCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 6, {
                  expected: 'a string of 6 characters',
                }),
              ),
            ).annotate({
              description:
                "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
              jsonSchemaExamples: ['123456'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
