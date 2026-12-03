import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getV2Currencies: t.procedure.output(SupportedCurrencyResponseV2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FundingAccounts: t.procedure
    .input(
      z.object({
        payorId: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        country: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['USD'] })
          .exactOptional(),
        type: FundingAccountTypeV2Schema.exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('accountName:asc')
          .exactOptional(),
        sensitive: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListFundingAccountsResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FundingAccounts: t.procedure.input(CreateFundingAccountRequestV2Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FundingAccountsFundingAccountId: t.procedure
    .input(
      z.object({
        fundingAccountId: z.uuid(),
        sensitive: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FundingAccountResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PayorsPayorId: t.procedure
    .input(z.object({ payorId: z.uuid() }))
    .output(PayorV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourceAccounts: t.procedure
    .input(
      z.object({
        physicalAccountName: z.string().exactOptional(),
        physicalAccountId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        fundingAccountId: z.uuid().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z
          .string()
          .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
          .default('fundingRef:asc')
          .exactOptional(),
      }),
    )
    .output(ListSourceAccountResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourceAccountsSourceAccountId: t.procedure
    .input(z.object({ sourceAccountId: z.uuid() }))
    .output(SourceAccountResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SourceAccountsSourceAccountIdFundingRequest: t.procedure
    .input(
      z.object({
        sourceAccountId: z.uuid(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9999999999n))
          .meta({ description: 'Amount to fund, decimal implied' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SourceAccountsSourceAccountIdTransfers: t.procedure
    .input(
      z.object({
        sourceAccountId: z.uuid(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9999999999n))
          .meta({ description: 'Amount to transfer, in minor units' }),
        currency: z
          .string()
          .length(3)
          .meta({ examples: ['USD'] }),
        toSourceAccountId: z
          .uuid()
          .meta({ description: "The 'to' source account id, which will be credited" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SupportedCountries: t.procedure.output(SupportedCountriesResponseV2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Users: t.procedure
    .input(
      z.object({
        type: UserTypeSchema.exactOptional(),
        status: UserStatusSchema.exactOptional(),
        entityId: z.uuid().exactOptional(),
        payeeType: PayeeTypeSchema.exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('email:asc')
          .exactOptional(),
      }),
    )
    .output(PagedUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersInvite: t.procedure.input(InviteUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersRegistrationSms: t.procedure.input(RegisterSmsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UsersSelf: t.procedure.output(UserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersSelfMfaUnregister: t.procedure
    .input(SelfMFATypeUnregisterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfPassword: t.procedure.input(SelfUpdatePasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersSelfPasswordValidate: t.procedure
    .input(PasswordRequestSchema)
    .output(ValidatePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfUserDetailsUpdate: t.procedure
    .input(PayeeUserSelfUpdateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserId: t.procedure
    .input(z.object({ userId: z.uuid() }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UsersUserId: t.procedure.input(z.object({ userId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdDisable: t.procedure.input(z.object({ userId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdEnable: t.procedure.input(z.object({ userId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdMfaUnregister: t.procedure
    .input(
      z.object({
        userId: z.uuid(),
        mfaType: z
          .enum(['YUBIKEY', 'TOTP'])
          .meta({ description: 'The type of the MFA device', examples: ['TOTP'] }),
        verificationCode: z
          .string()
          .length(6)
          .nullable()
          .meta({
            description:
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            examples: ['123456'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdRoleUpdate: t.procedure
    .input(
      z.object({
        userId: z.uuid(),
        roles: z
          .array(z.string())
          .meta({
            description:
              '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
            examples: [['payor.admin']],
          }),
        verificationCode: z
          .string()
          .length(6)
          .nullable()
          .meta({
            description:
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            examples: ['123456'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdTokens: t.procedure
    .input(
      z.object({
        userId: z.uuid(),
        tokenType: z
          .enum(['INVITE_MFA_USER', 'MFA_REGISTRATION'])
          .meta({ description: 'The type of the token to resend', examples: ['INVITE_MFA_USER'] }),
        verificationCode: z
          .string()
          .length(6)
          .nullable()
          .meta({
            description:
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            examples: ['123456'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdUnlock: t.procedure.input(z.object({ userId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdUserDetailsUpdate: t.procedure
    .input(
      z.object({
        userId: z.uuid(),
        email: z
          .email()
          .nullable()
          .meta({ description: 'the email address of the user', examples: ['foo@example.com'] })
          .exactOptional(),
        firstName: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        lastName: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        mfaType: MFATypeSchema.exactOptional(),
        primaryContactNumber: z
          .string()
          .regex(/^\+[1-9]\d{1,14}$/)
          .nullable()
          .meta({
            description: 'The main contact number for the user\n',
            examples: ['11235555555'],
          })
          .exactOptional(),
        secondaryContactNumber: z
          .string()
          .regex(/^\+[1-9]\d{1,14}$/)
          .nullable()
          .meta({
            description: 'The secondary contact number for the user\n',
            examples: ['11235555550'],
          })
          .exactOptional(),
        smsNumber: z
          .string()
          .regex(/^\+[1-9]\d{1,14}$/)
          .nullable()
          .meta({
            description: 'The phone number of a device that the user can receive sms messages on\n',
            examples: ['11235555555'],
          })
          .exactOptional(),
        verificationCode: z
          .string()
          .length(6)
          .nullable()
          .meta({
            description:
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            examples: ['123456'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
