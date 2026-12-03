import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthRecipeUserSchema,
  CodeIdSchema,
  CodeLifetimeSchema,
  CookieInfoSchema,
  CreateJWTAlgorithmSchema,
  CreateJWTPayloadSchema,
  DeviceIdSchema,
  EmailSchema,
  EmailVerificationVerifyTokenRequestSchema,
  EnableAntiCsrfSchema,
  ExpirySchema,
  HandleSchema,
  HelloResponseSchema,
  IsVerifiedSchema,
  JwkSchema,
  JwksDomainSchema,
  JwtValiditySchema,
  LinkCodeSchema,
  MessageSchema,
  OauthClientSchema,
  OauthErrorSchema,
  PaginationTokenSchema,
  PasswordSchema,
  PhoneNumberSchema,
  PreAuthSessionIdSchema,
  RoleSchema,
  SessionHandlesSchema,
  SessionSchema,
  StatusOKResponseSchema,
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantIdSchema,
  TenantInputSchema,
  TenantInputV2Schema,
  ThirdPartyEmailSchema,
  ThirdPartyIdSchema,
  ThirdPartyProviderConfigSchema,
  ThirdPartyUserIdSchema,
  TimeCreatedSchema,
  TokenSchema,
  TokenTheftResponseSchema,
  TryRefreshTokenResponseSchema,
  UnauthorisedMessageResponseSchema,
  UnknownRoleResponseSchema,
  UnknownUserIdResponseSchema,
  UserDataInDatabaseSchema,
  UserDataInJWTSchema,
  UserIdSchema,
  UserInputCodeSchema,
  UserMetadataSchema,
  UserMetadataUpdateSchema,
  WrongCredentialsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const appidAppIdRouter = t.router({
  getAppidAppIdRecipeAccountlinkingUserPrimaryCheck: t.procedure
    .input(
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          wasAlreadyAPrimaryUser: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        z.object({
          status: z
            .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
        z.object({
          status: z
            .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeAccountlinkingUserLinkCheck: t.procedure
    .input(
      z.object({
        primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          accountsAlreadyLinked: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        z.object({
          status: z
            .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
        z.object({
          status: z
            .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
        z.object({ status: z.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserPrimary: t.procedure
    .input(
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          wasAlreadyAPrimaryUser: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
        }),
        z.object({
          status: z
            .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
        z.object({
          status: z
            .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserLink: t.procedure
    .input(
      z.object({
        primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          accountsAlreadyLinked: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
        }),
        z.object({
          status: z
            .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          description: z.string().exactOptional(),
        }),
        z.object({
          status: z
            .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
            .exactOptional(),
          primaryUserId: z
            .string()
            .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
            .exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
          description: z.string().exactOptional(),
        }),
        z.object({ status: z.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserUnlink: t.procedure
    .input(
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          wasRecipeUserDeleted: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          wasLinked: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        existingDeviceName: z.string().meta({ examples: ['My Authy App'] }),
        newDeviceName: z.string().meta({ examples: ['A better name for my TOTP device'] }),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional() }),
        z.object({ status: z.literal('UNKNOWN_DEVICE_ERROR').exactOptional() }),
        z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        deviceName: z
          .string()
          .meta({ examples: ['My Authy App'] })
          .exactOptional(),
        skew: z.number().meta({ examples: [0] }),
        period: z.number().meta({ examples: [30] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          secret: z
            .string()
            .meta({ examples: ['JBSWY3DPEHPK3PXP'] })
            .exactOptional(),
          deviceName: z
            .string()
            .meta({ examples: ['d1'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeTotpDeviceList: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema,
          devices: z
            .array(
              z.object({
                name: z.string().exactOptional(),
                period: z.number().exactOptional(),
                skew: z.number().exactOptional(),
                verified: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDeviceRemove: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        deviceName: z.string().meta({ examples: ['My Authy App'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didDeviceExist: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpVerify: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        totp: z.string().meta({ examples: ['123456'] }),
        allowUnverifiedDevices: z.boolean().meta({ examples: [false] }),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional() }),
        z.object({
          status: z.literal('INVALID_TOTP_ERROR').exactOptional(),
          currentNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          maxNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() }),
        z.object({
          status: z.literal('LIMIT_REACHED_ERROR').exactOptional(),
          retryAfterMs: z
            .number()
            .meta({ examples: [90000] })
            .exactOptional(),
          currentNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          maxNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpDeviceVerify: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        deviceName: z.string().meta({ examples: ['My Authy App'] }),
        totp: z.string().meta({ examples: ['123456'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          wasAlreadyVerified: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('UNKNOWN_DEVICE_ERROR').exactOptional() }),
        z.object({
          status: z.literal('INVALID_TOTP_ERROR').exactOptional(),
          currentNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          maxNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
        z.object({
          status: z.literal('LIMIT_REACHED_ERROR').exactOptional(),
          retryAfterMs: z
            .number()
            .meta({ examples: [90000] })
            .exactOptional(),
          currentNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          maxNumberOfFailedAttempts: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUseridMap: t.procedure
    .input(
      z.object({
        userId: z.string(),
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema,
          superTokensUserId: UserIdSchema,
          externalUserId: z.string().meta({ examples: ['externalId'] }),
          externalUserIdInfo: z
            .string()
            .meta({ examples: ['Info about external userId'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('UNKNOWN_MAPPING_ERROR').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMap: t.procedure
    .input(
      z.object({
        superTokensUserId: UserIdSchema,
        externalUserId: z.string().meta({ examples: ['externalId'] }),
        externalUserIdInfo: z
          .string()
          .meta({ examples: ['Info about external userId'] })
          .exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional() }),
        z.object({ status: z.literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR').exactOptional() }),
        z.object({
          status: z.literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR').exactOptional(),
          doesSuperTokensUserIdExist: z.boolean().exactOptional(),
          doesExternalUserIdExist: z.boolean().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMapRemove: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        didMappingExist: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUseridExternalUserIdInfo: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
        externalUserIdInfo: z
          .string()
          .nullable()
          .meta({ examples: ['new external userId info'] }),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional() }),
        z.object({ status: z.literal('UNKNOWN_MAPPING_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeCheck: t.procedure
    .input(
      z.xor([
        z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        z.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          consumedDevice: z
            .object({
              preAuthSessionId: PreAuthSessionIdSchema,
              failedCodeInputAttemptCount: z.number().meta({ examples: [2] }),
              email: EmailSchema.exactOptional(),
              phoneNumber: PhoneNumberSchema.exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          status: z
            .enum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'])
            .exactOptional(),
          failedCodeInputAttemptCount: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          maximumCodeInputAttempts: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('RESTART_FLOW_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeConsume: t.procedure
    .input(
      z.xor([
        z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        z.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          createdNewUser: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
          recipeUserId: UserIdSchema.exactOptional(),
          consumedDevice: z
            .object({
              preAuthSessionId: PreAuthSessionIdSchema,
              failedCodeInputAttemptCount: z.number().meta({ examples: [2] }),
              email: EmailSchema.exactOptional(),
              phoneNumber: PhoneNumberSchema.exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          status: z
            .enum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'])
            .exactOptional(),
          failedCodeInputAttemptCount: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          maximumCodeInputAttempts: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('RESTART_FLOW_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCode: t.procedure
    .input(
      z.xor([
        z
          .object({ email: EmailSchema, userInputCode: UserInputCodeSchema.exactOptional() })
          .meta({ examples: [{ email: 'test@example.com' }] }),
        z.object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: UserInputCodeSchema.exactOptional(),
        }),
        z.object({ deviceId: DeviceIdSchema, userInputCode: UserInputCodeSchema.exactOptional() }),
      ]),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
          codeId: CodeIdSchema.exactOptional(),
          deviceId: DeviceIdSchema.exactOptional(),
          userInputCode: UserInputCodeSchema.exactOptional(),
          linkCode: LinkCodeSchema.exactOptional(),
          timeCreated: TimeCreatedSchema.exactOptional(),
          codeLifetime: CodeLifetimeSchema.exactOptional(),
        }),
        z.object({
          status: z
            .enum(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR'])
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeRemove: t.procedure
    .input(
      z.xor([
        z.object({ codeId: CodeIdSchema }),
        z.object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
    )
    .output(z.object({ status: StatusOKSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSigninupCodes: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
        deviceId: DeviceIdSchema.exactOptional(),
        preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        devices: z
          .array(
            z.object({
              preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
              failedCodeInputAttemptCount: z
                .number()
                .meta({ examples: [2] })
                .exactOptional(),
              email: EmailSchema.exactOptional(),
              phoneNumber: PhoneNumberSchema.exactOptional(),
              codes: z
                .array(
                  z.object({
                    codeId: CodeIdSchema.exactOptional(),
                    timeCreated: TimeCreatedSchema.exactOptional(),
                    codeLifetime: CodeLifetimeSchema.exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodesRemove: t.procedure
    .input(z.xor([z.object({ email: EmailSchema }), z.object({ phoneNumber: PhoneNumberSchema })]))
    .output(z.object({ status: StatusOKSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        email: EmailSchema.exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
        }),
        z.object({
          status: z
            .enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR', 'UNKNOWN_PHONE_NUMBER_ERROR'])
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      z
        .looseObject({
          recipeUserId: UserIdSchema.exactOptional(),
          email: EmailSchema.nullable().exactOptional(),
          phoneNumber: PhoneNumberSchema.nullable().exactOptional(),
        })
        .refine((val) => ['userId'].every((key) => key in val)),
    )
    .output(
      z.xor([
        z.object({
          status: z
            .enum([
              'OK',
              'UNKNOWN_USER_ID_ERROR',
              'EMAIL_ALREADY_EXISTS_ERROR',
              'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
            ])
            .exactOptional(),
        }),
        z.object({
          status: z
            .enum(['EMAIL_CHANGE_NOT_ALLOWED_ERROR', 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'])
            .exactOptional(),
          reason: z.string().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignin: t.procedure
    .input(
      z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
          recipeUserId: UserIdSchema.exactOptional(),
        }),
        WrongCredentialsResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignup: t.procedure
    .input(
      z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
          recipeUserId: UserIdSchema.exactOptional(),
        }),
        z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(z.object({ email: EmailSchema.exactOptional(), userId: UserIdSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
        }),
        z.object({
          status: z.enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']).exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      z.object({
        recipeUserId: UserIdSchema.exactOptional(),
        email: EmailSchema.exactOptional(),
        password: PasswordSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: z
            .enum(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR'])
            .exactOptional(),
        }),
        z.object({
          status: z.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR').exactOptional(),
          reason: z.string().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetToken: t.procedure
    .input(z.object({ userId: UserIdSchema, email: EmailSchema }))
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional(), token: TokenSchema.exactOptional() }),
        UnknownUserIdResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordReset: t.procedure
    .input(
      z.object({
        method: z.literal('token').exactOptional(),
        token: TokenSchema.exactOptional(),
        newPassword: z
          .string()
          .meta({ examples: ['newpassword123'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional(), userId: UserIdSchema.exactOptional() }),
        z.object({ status: z.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordhashImport: t.procedure
    .input(
      z.object({
        email: EmailSchema.exactOptional(),
        passwordHash: z
          .string()
          .meta({ examples: ['passwordHash'] })
          .exactOptional(),
        hashingAlgorithm: z.enum(['argon2', 'bcrypt', 'firebase_scrypt']).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        user: AuthRecipeUserSchema.exactOptional(),
        didUserAlreadyExist: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume: t.procedure
    .input(z.object({ token: TokenSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          userId: UserIdSchema.exactOptional(),
          email: EmailSchema.exactOptional(),
        }),
        z.object({ status: z.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninup: t.procedure
    .input(
      z.object({
        thirdPartyId: ThirdPartyIdSchema.exactOptional(),
        thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
        email: ThirdPartyEmailSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          createdNewUser: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
          recipeUserId: UserIdSchema.exactOptional(),
        }),
        z.object({
          status: z.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR').exactOptional(),
          reason: z.string().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        thirdPartyId: ThirdPartyIdSchema.exactOptional(),
        thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
        }),
        z.object({
          status: z
            .enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR'])
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUsersByEmail: t.procedure
    .input(z.object({ email: z.string().meta({ examples: ['john.doe@example.com'] }) }))
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        users: z.array(AuthRecipeUserSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyToken: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional(), token: TokenSchema.exactOptional() }),
        z.object({ status: z.literal('EMAIL_ALREADY_VERIFIED_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(z.object({ status: z.literal('OK').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerify: t.procedure
    .input(
      z.object({ method: z.literal('token').exactOptional(), token: TokenSchema.exactOptional() }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          userId: UserIdSchema.exactOptional(),
          email: EmailSchema.exactOptional(),
        }),
        z.object({ status: z.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserEmailVerify: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['johndoe@gmail.com'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        isVerified: IsVerifiedSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserEmailVerifyRemove: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(z.object({ status: z.literal('OK').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserMetadata: t.procedure
    .input(
      z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        metadata: UserMetadataSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUserMetadata: t.procedure
    .input(
      z.object({
        userId: UserIdSchema.exactOptional(),
        metadataUpdate: UserMetadataUpdateSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        metadata: UserMetadataSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserMetadataRemove: t.procedure
    .input(z.object({ userId: UserIdSchema.exactOptional() }))
    .output(z.object({ status: StatusOKSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUserRole: t.procedure
    .input(z.object({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didUserAlreadyHaveRole: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        UnknownRoleResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserRoleRemove: t.procedure
    .input(z.object({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didUserHaveRole: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        UnknownRoleResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUserRoles: t.procedure
    .input(
      z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        roles: z.array(RoleSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeRoleUsers: t.procedure
    .input(z.object({ role: z.string().meta({ examples: ['admin'] }) }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          users: z.array(UserIdSchema).exactOptional(),
        }),
        UnknownRoleResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeRole: t.procedure
    .input(
      z.object({
        role: RoleSchema,
        permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        createdNewRole: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRolePermissions: t.procedure
    .input(z.object({ role: z.string().meta({ examples: ['admin'] }) }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
        }),
        UnknownRoleResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRolePermissionsRemove: t.procedure
    .input(
      z.object({
        role: RoleSchema,
        permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
      }),
    )
    .output(
      z.xor([z.object({ status: StatusOKSchema.exactOptional() }), UnknownRoleResponseSchema]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipePermissionRoles: t.procedure
    .input(z.object({ permission: z.string().meta({ examples: ['permission'] }) }))
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRoleRemove: t.procedure
    .input(z.object({ role: RoleSchema }))
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        didRoleExist: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRoles: t.procedure
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSession: t.procedure
    .input(
      z.object({
        userId: UserIdSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
        userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
        enableAntiCsrf: EnableAntiCsrfSchema.exactOptional(),
        useDynamicSigningKey: z
          .boolean()
          .meta({
            description:
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        session: SessionSchema.exactOptional(),
        accessToken: CookieInfoSchema.exactOptional(),
        refreshToken: CookieInfoSchema.exactOptional(),
        antiCsrfToken: TokenSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSession: t.procedure
    .input(z.object({ sessionHandle: HandleSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
          userDataInJWT: UserDataInJWTSchema.exactOptional(),
          userId: UserIdSchema.exactOptional(),
          expiry: ExpirySchema.exactOptional(),
          timeCreated: TimeCreatedSchema.exactOptional(),
          sessionHandle: HandleSchema.exactOptional(),
          tenantId: TenantIdSchema.exactOptional(),
        }),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSessionRemove: t.procedure
    .input(
      z.xor([
        z.object({ sessionHandles: SessionHandlesSchema.exactOptional() }),
        z.object({ userId: UserIdSchema, revokeAcrossAllTenants: z.boolean().exactOptional() }),
      ]),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        sessionHandlesRevoked: SessionHandlesSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionVerify: t.procedure
    .input(
      z.object({
        accessToken: TokenSchema.exactOptional(),
        enableAntiCsrf: EnableAntiCsrfSchema.exactOptional(),
        doAntiCsrfCheck: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        checkDatabase: z
          .boolean()
          .meta({
            description:
              'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
            examples: [false],
          })
          .exactOptional(),
        antiCsrfToken: TokenSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          session: SessionSchema.exactOptional(),
          accessToken: CookieInfoSchema.exactOptional(),
        }),
        UnauthorisedMessageResponseSchema,
        z.object({
          status: TryRefreshTokenResponseSchema.exactOptional(),
          message: MessageSchema.exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRefresh: t.procedure
    .input(
      z.object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: TokenSchema.exactOptional(),
        useDynamicSigningKey: z.boolean(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          session: SessionSchema.exactOptional(),
          accessToken: CookieInfoSchema.exactOptional(),
          refreshToken: CookieInfoSchema.exactOptional(),
          antiCsrfToken: TokenSchema.exactOptional(),
        }),
        z.object({
          status: TokenTheftResponseSchema.exactOptional(),
          session: z
            .object({ handle: HandleSchema.exactOptional(), userId: UserIdSchema.exactOptional() })
            .exactOptional(),
        }),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSessionUser: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        fetchAcrossAllTenants: z.enum(['true', 'false']).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        sessionHandles: SessionHandlesSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRegenerate: t.procedure
    .input(
      z.object({
        accessToken: TokenSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          session: SessionSchema.exactOptional(),
          accessToken: CookieInfoSchema.exactOptional(),
        }),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSessionData: t.procedure
    .input(z.object({ sessionHandle: HandleSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
        }),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeSessionData: t.procedure
    .input(
      z.object({
        sessionHandle: HandleSchema.exactOptional(),
        userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
      }),
    )
    .output(z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeJwt: t.procedure
    .input(
      z.object({
        payload: CreateJWTPayloadSchema.exactOptional(),
        algorithm: CreateJWTAlgorithmSchema.exactOptional(),
        jwksDomain: JwksDomainSchema.exactOptional(),
        validity: JwtValiditySchema.exactOptional(),
        useStaticSigningKey: z
          .boolean()
          .meta({
            description:
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          jwt: z
            .string()
            .meta({
              examples: [
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
              ],
            })
            .exactOptional(),
        }),
        z.object({ status: z.literal('UNSUPPORTED_ALGORITHM_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeJwtJwks: t.procedure
    .output(
      z.object({
        status: z.literal('OK').exactOptional(),
        keys: z.array(JwkSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdWellKnownJwksJson: t.procedure
    .output(z.object({ keys: z.array(JwkSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(z.object({ sessionHandle: HandleSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          userDataInJWT: UserDataInJWTSchema.exactOptional(),
        }),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(
      z.object({
        sessionHandle: HandleSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
      }),
    )
    .output(z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      z.xor([
        z.object({
          email: z
            .string()
            .meta({ examples: ['test@example.com'] })
            .exactOptional(),
          newPassword: z
            .string()
            .meta({ examples: ['password@123'] })
            .exactOptional(),
          newEmail: z
            .string()
            .meta({ examples: ['test2@example.com'] })
            .exactOptional(),
        }),
        z.object({
          userId: z
            .string()
            .meta({ examples: ['ue21r-fw32r3-d121-d1'] })
            .exactOptional(),
          newPassword: z
            .string()
            .meta({ examples: ['password@123'] })
            .exactOptional(),
          newEmail: z
            .string()
            .meta({ examples: ['test2@example.com'] })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.xor([
        z.object({
          status: z.literal('OK').exactOptional(),
          user: z
            .object({
              userId: z
                .string()
                .meta({ examples: ['r23r-f235th54-g3413gf-r32dr2'] })
                .exactOptional(),
              email: z
                .string()
                .meta({ examples: ['test@example.com'] })
                .exactOptional(),
              timeCreated: z
                .number()
                .meta({ examples: [391238234792] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
        z.object({
          status: z.literal('PASSWORD_WEAK_ERROR').exactOptional(),
          message: z
            .string()
            .meta({ examples: ['Your password must have at least 8 characters'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('INVALID_EMAIL_ERROR').exactOptional() }),
        z.object({ status: z.literal('UNKNOWN_USER_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['password@123'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: z.literal('OK').exactOptional(),
          user: z
            .object({
              userId: z
                .string()
                .meta({ examples: ['example-userid'] })
                .exactOptional(),
              email: z
                .string()
                .meta({ examples: ['test@example.com'] })
                .exactOptional(),
              timeCreated: z
                .number()
                .meta({ examples: [1231321231] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
        z.object({
          status: z.literal('PASSWORD_WEAK_ERROR').exactOptional(),
          message: z
            .string()
            .meta({ examples: ['Your password must have at least 8 characters'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('INVALID_EMAIL_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        didUserExist: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUsers: t.procedure
    .output(
      z.object({
        status: z.literal('OK').exactOptional(),
        users: z
          .array(
            z.object({
              email: z
                .string()
                .meta({ examples: ['test@example.com'] })
                .exactOptional(),
              userId: z
                .string()
                .meta({ examples: ['uf2323-f223r233-f23-f23-f2f32'] })
                .exactOptional(),
              timeCreated: z
                .number()
                .meta({ examples: [16382348324] })
                .exactOptional(),
              isSuspended: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSessionVerify: t.procedure
    .input(
      z.object({
        sessionId: z
          .string()
          .meta({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({ status: z.literal('OK').exactOptional(), email: z.string().exactOptional() }),
        z.object({
          status: z.literal('USER_SUSPENDED_ERROR').exactOptional(),
          message: z
            .string()
            .meta({
              examples: [
                'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
              ],
            })
            .exactOptional(),
        }),
        z.object({ status: z.literal('INVAlID_SESSION_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardSession: t.procedure
    .input(
      z.object({
        sessionId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ status: StatusOKSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSignin: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['password@123'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: z.literal('OK').exactOptional(),
          sessionId: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        }),
        z.object({
          status: z.literal('USER_SUSPENDED_ERROR').exactOptional(),
          message: z
            .string()
            .meta({
              examples: [
                'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
              ],
            })
            .exactOptional(),
        }),
        z.object({ status: z.literal('INVAlID_CREDENTIALS_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUserSessions: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        sessions: z
          .array(
            z.object({
              userId: UserIdSchema.exactOptional(),
              sessionId: z
                .string()
                .meta({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] })
                .exactOptional(),
              timeCreated: z
                .number()
                .meta({ examples: [16382348324] })
                .exactOptional(),
              expiry: z
                .number()
                .meta({ examples: [16382348324] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdApiversion: t.procedure
    .input(
      z.object({
        websiteDomain: z
          .string()
          .meta({ examples: ['https://example.com'] })
          .exactOptional(),
        apiDomain: z
          .string()
          .meta({ examples: ['https://api.example.com'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ versions: z.array(z.string().meta({ examples: [['2.13']] })).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantId: t.procedure.output(HelloResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppidAppIdTelemetry: t.procedure
    .output(
      z.xor([
        z.object({
          exists: z.literal(true).exactOptional(),
          telemetryId: z
            .string()
            .meta({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] })
            .exactOptional(),
        }),
        z.object({
          exists: z
            .boolean()
            .meta({ examples: [[false]] })
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersCount: t.procedure
    .input(
      z.object({
        includeRecipeIds: z
          .string()
          .meta({ examples: ['val1,val2,val3..'] })
          .exactOptional(),
        includeAllTenants: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        count: z
          .number()
          .meta({ examples: [1000000] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUsersCountActive: t.procedure
    .input(z.object({ since: z.number().meta({ examples: [1679875200000] }) }))
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        count: z
          .number()
          .meta({ examples: [100000] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsers: t.procedure
    .input(
      z.object({
        includeRecipeIds: z
          .string()
          .meta({ examples: ['val1,val2,val3..'] })
          .exactOptional(),
        paginationToken: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        timeJoinedOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        phone: z
          .number()
          .meta({ examples: [911234567890] })
          .exactOptional(),
        recipe: z
          .string()
          .meta({ examples: ['emailpassword'] })
          .exactOptional(),
        provider: z
          .string()
          .meta({ examples: ['google'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        users: z
          .array(z.strictObject({ user: AuthRecipeUserSchema.exactOptional() }))
          .exactOptional(),
        nextPaginationToken: PaginationTokenSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdUserRemove: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ status: StatusOKSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserSearchTags: t.procedure
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        tags: z
          .array(z.string().meta({ examples: [['email', 'phone', 'provider']] }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeFeatureflag: t.procedure
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        features: z
          .array(z.string())
          .meta({ examples: [['feature_1', 'feature_2']] })
          .exactOptional(),
        usageStats: z.object({}).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeLicense: t.procedure
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          licenseKey: z
            .string()
            .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('NO_LICENSE_KEY_FOUND_ERROR').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdEeLicense: t.procedure
    .input(
      z.object({
        licenseKey: z
          .string()
          .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema.exactOptional() }),
        z.object({ status: z.literal('MISSING_EE_FOLDER_ERROR').exactOptional() }),
        z.object({ status: z.literal('INVALID_LICENSE_KEY_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdEeLicense: t.procedure
    .output(z.object({ status: StatusOKSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserId: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          user: AuthRecipeUserSchema.exactOptional(),
        }),
        z.object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersByAccountinfo: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({ examples: ['+911234567890'] })
          .exactOptional(),
        thirdPartyId: z
          .string()
          .meta({ examples: ['google'] })
          .exactOptional(),
        thirdPartyUserId: z
          .string()
          .meta({ examples: ['1234567890'] })
          .exactOptional(),
        doUnionOfAccountInfo: z.boolean().meta({ examples: [true] }),
      }),
    )
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        users: z.array(AuthRecipeUserSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRequestsStats: t.procedure
    .output(
      z.object({
        status: StatusOKSchema.exactOptional(),
        atMinute: z
          .number()
          .meta({ examples: [16382348] })
          .exactOptional(),
        averageRequestsPerSecond: z.array(z.number().meta({ examples: [10.5] })).exactOptional(),
        peakRequestsPerSecond: z.array(z.number().meta({ examples: [20] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenant: t.procedure
    .input(z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputSchema))
    .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenantV2: t.procedure
    .input(z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputV2Schema))
    .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenant: t.procedure
    .output(
      z.xor([
        z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), TenantConfigSchema),
        z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenantV2: t.procedure
    .output(
      z.xor([
        z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), TenantConfigV2Schema),
        z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeDashboardTenantCoreConfig: t.procedure
    .output(
      z.object({
        status: StatusOKSchema,
        config: z.array(
          z.object({
            key: z
              .string()
              .meta({ examples: ['password_reset_token_lifetime'] })
              .exactOptional(),
            valueType: z
              .enum(['string', 'number', 'boolean'])
              .nullable()
              .meta({ examples: ['number'] })
              .exactOptional(),
            value: z
              .xor([z.string(), z.number(), z.boolean()])
              .nullable()
              .meta({ examples: [3600000] })
              .exactOptional(),
            description: z
              .string()
              .meta({
                examples: [
                  'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                ],
              })
              .exactOptional(),
            isDifferentAcrossTenants: z.boolean().exactOptional(),
            possibleValues: z.array(z.string()).nullable().exactOptional(),
            isNullable: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            defaultValue: z
              .xor([z.string(), z.number(), z.boolean()])
              .nullable()
              .meta({ examples: [3600000] })
              .exactOptional(),
            isPluginProperty: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            isPluginPropertyEditable: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeMultitenancyTenantRemove: t.procedure
    .input(z.object({ tenantId: TenantIdSchema }))
    .output(z.object({ status: StatusOKSchema, didExist: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantList: t.procedure
    .output(z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantListV2: t.procedure
    .output(z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigV2Schema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty: t.procedure
    .input(
      z.object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
        z.object({ status: z.literal('CONFIG_VALIDATION_ERROR'), reason: z.string() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove: t.procedure
    .input(z.object({ thirdPartyId: ThirdPartyIdSchema }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didConfigExist: z.boolean().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUser: t.procedure
    .input(z.object({ recipeUserId: UserIdSchema }))
    .output(
      z.xor([
        z.object({ status: StatusOKSchema, wasAlreadyAssociated: z.boolean() }),
        z.object({
          status: z.enum([
            'UNKNOWN_USER_ID_ERROR',
            'EMAIL_ALREADY_EXISTS_ERROR',
            'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
            'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
          ]),
        }),
        z.object({
          status: z.literal('ASSOCIATION_NOT_ALLOWED_ERROR').exactOptional(),
          reason: z.string().exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove: t.procedure
    .input(z.object({ recipeUserId: UserIdSchema }))
    .output(z.object({ status: StatusOKSchema, wasAssociated: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClients: t.procedure
    .input(z.object({ clientId: z.string() }))
    .output(
      z.xor([
        z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthClients: t.procedure
    .input(OauthClientSchema)
    .output(
      z.xor([
        z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClients: t.procedure
    .input(OauthClientSchema)
    .output(
      z.xor([
        z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClientsList: t.procedure
    .input(
      z.object({
        pageSize: z
          .int()
          .meta({ examples: [250] })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ examples: ['1234567890'] })
          .exactOptional(),
        clientName: z
          .string()
          .meta({ examples: ['My App'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          clients: z.array(OauthClientSchema).exactOptional(),
          nextPaginationToken: z.string().exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClientsRemove: t.procedure
    .input(
      z.object({
        clientId: z
          .string()
          .meta({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didExist: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsConsent: t.procedure
    .input(z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          client: OauthClientSchema.exactOptional(),
          requestedScope: z.array(z.string()).exactOptional(),
          requestedAudience: z.array(z.string()).exactOptional(),
          requestedClaims: z
            .object({
              idToken: z
                .object({
                  property1: z.string().exactOptional(),
                  property2: z.string().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          loginHint: z.string().exactOptional(),
          uiLocales: z.array(z.string()).exactOptional(),
          acrValues: z.array(z.string()).exactOptional(),
          subject: z.string().exactOptional(),
          requestUrl: z.string().exactOptional(),
          skip: z.boolean().exactOptional(),
          clientId: z.string().exactOptional(),
          redirectUri: z.string().exactOptional(),
          forceSubjectIdentifier: z.string().exactOptional(),
          requestedAccessTokenAudience: z.array(z.string()).exactOptional(),
          context: z.object({}).exactOptional(),
          sessionId: z.string().exactOptional(),
          loginSessionId: z.string().exactOptional(),
          loginChallenge: z.string().exactOptional(),
          loginRequestedAt: z.string().exactOptional(),
          consentRequestedAt: z.string().exactOptional(),
          consentChallenge: z.string().exactOptional(),
          consentSkip: z.boolean().exactOptional(),
          consentRemember: z.boolean().exactOptional(),
          consentRememberFor: z.int().exactOptional(),
          consentError: z
            .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
            .exactOptional(),
          consentErrorDebug: z.string().exactOptional(),
          consentErrorDescription: z.string().exactOptional(),
          consentErrorHint: z.string().exactOptional(),
          consentErrorCode: z.string().exactOptional(),
          consentStatusCode: z.int().exactOptional(),
          sessionIdToken: z
            .object({
              property1: z.string().exactOptional(),
              property2: z.string().exactOptional(),
            })
            .exactOptional(),
          sessionAccessToken: z
            .object({
              property1: z.string().exactOptional(),
              property2: z.string().exactOptional(),
            })
            .exactOptional(),
          sessionToken: z
            .object({
              property1: z.string().exactOptional(),
              property2: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentAccept: t.procedure
    .input(
      z.object({
        consentChallenge: z.string().meta({ examples: ['1234567890'] }),
        context: z.object({}).exactOptional(),
        grantAccessTokenAudience: z.array(z.string()).exactOptional(),
        grantScope: z.array(z.string()).exactOptional(),
        handledAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2019-08-24T14:15:22Z'] })
          .exactOptional(),
        remember: z.boolean().exactOptional(),
        rememberFor: z.int().exactOptional(),
        session: z
          .object({ accessToken: z.any().exactOptional(), idToken: z.any().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          redirectTo: z
            .string()
            .meta({ examples: ['{apiDomain}/oauth/consent?...'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentReject: t.procedure
    .input(
      z.object({
        consentChallenge: z.string().meta({ examples: ['1234567890'] }),
        error: z.string().exactOptional(),
        errorDebug: z.string().exactOptional(),
        errorDescription: z.string().exactOptional(),
        errorHint: z.string().exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [400] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          redirectTo: z
            .string()
            .meta({ examples: ['{apiDomain}/oauth/consent?...'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsLogin: t.procedure
    .input(z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          challenge: z.string().exactOptional(),
          client: OauthClientSchema.exactOptional(),
          oidcContext: z
            .object({
              acrValues: z.array(z.string()).exactOptional(),
              display: z.string().exactOptional(),
              idTokenHintClaims: z.object({}).exactOptional(),
              loginHint: z.string().exactOptional(),
              uiLocales: z.array(z.string()).exactOptional(),
              requestUrl: z.string().exactOptional(),
              requestedAccessTokenAudience: z.array(z.string()).exactOptional(),
              requestedScope: z.array(z.string()).exactOptional(),
              sessionId: z.string().exactOptional(),
              skip: z.boolean().exactOptional(),
              subject: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginAccept: t.procedure
    .input(
      z.object({
        loginChallenge: z.string().meta({ examples: ['1234567890'] }),
        acr: z.string().exactOptional(),
        amr: z.array(z.string()).exactOptional(),
        context: z.string().nullable().exactOptional(),
        extendSessionLifespan: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        forceSubjectIdentifier: z.string().exactOptional(),
        identityProviderSessionId: z.string().exactOptional(),
        remember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        rememberFor: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        subject: z.string(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          redirectTo: z
            .string()
            .meta({ examples: ['{apiDomain}/oauth/login?...'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginReject: t.procedure
    .input(
      z.object({
        loginChallenge: z.string().meta({ examples: ['1234567890'] }),
        error: z.string().exactOptional(),
        errorDebug: z.string().exactOptional(),
        errorDescription: z.string().exactOptional(),
        errorHint: z.string().exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          redirectTo: z
            .string()
            .meta({ examples: ['{apiDomain}/oauth/login?...'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutAccept: t.procedure
    .input(z.object({ challenge: z.string().exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          redirectTo: z
            .string()
            .meta({ examples: ['{apiDomain}/oauth/logout?...'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutReject: t.procedure
    .input(z.object({ challenge: z.string().exactOptional() }))
    .output(z.xor([z.object({ status: StatusOKSchema.exactOptional() }), OauthErrorSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthSessionRevoke: t.procedure
    .input(z.object({ sessionHandle: z.string().exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didExist: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokenRevoke: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didExist: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokensRevoke: t.procedure
    .input(
      z.object({
        client_id: z
          .string()
          .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          didExist: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuth: t.procedure
    .output(
      z.xor([
        z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthToken: t.procedure
    .input(
      z.object({
        iss: z
          .string()
          .meta({ examples: ['https://api.auth.com'] })
          .exactOptional(),
        inputBody: z
          .object({})
          .meta({ examples: [{}] })
          .exactOptional(),
        useStaticSigningKey: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        authorizationHeader: z
          .string()
          .meta({ examples: ['Bearer 1234567890'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema,
          access_token: z
            .string()
            .meta({
              examples: [
                'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
              ],
            }),
          expires_in: z
            .int()
            .meta({ examples: [3599] })
            .exactOptional(),
          id_token: z
            .string()
            .meta({
              examples: [
                'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
              ],
            })
            .exactOptional(),
          refresh_token: z
            .string()
            .meta({
              examples: [
                'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
              ],
            })
            .exactOptional(),
          scope: z
            .string()
            .meta({ examples: ['openid offline_access'] })
            .exactOptional(),
          token_type: z
            .string()
            .meta({ examples: ['bearer'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthSessionsLogout: t.procedure
    .input(
      z.object({
        clientId: z
          .string()
          .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
          .exactOptional(),
        idTokenHint: z.string().exactOptional(),
        postLogoutRedirectUri: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          redirectTo: z
            .string()
            .meta({ examples: ['{apiDomain}/oauth/logout?...'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthIntrospect: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          active: z.boolean().exactOptional(),
          iat: z
            .int()
            .meta({ examples: [1740992368] })
            .exactOptional(),
          exp: z
            .int()
            .meta({ examples: [1740995969] })
            .exactOptional(),
          client_id: z
            .string()
            .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
            .exactOptional(),
          iss: z
            .string()
            .meta({ examples: ['http://localhost:3001/auth'] })
            .exactOptional(),
          jti: z
            .string()
            .meta({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] })
            .exactOptional(),
          nbf: z
            .int()
            .meta({ examples: [1740992368] })
            .exactOptional(),
          scp: z
            .array(z.string())
            .meta({ examples: [['openid', 'offline_access']] })
            .exactOptional(),
          sub: z
            .string()
            .meta({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })
            .exactOptional(),
          stt: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
          sessionHandle: z
            .string()
            .meta({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] })
            .exactOptional(),
          rsub: z
            .string()
            .meta({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })
            .exactOptional(),
          tId: z
            .string()
            .meta({ examples: ['public'] })
            .exactOptional(),
          gid: z
            .string()
            .meta({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] })
            .exactOptional(),
          token_type: z
            .string()
            .meta({ examples: ['Bearer'] })
            .exactOptional(),
          token_use: z
            .string()
            .meta({ examples: ['access_token'] })
            .exactOptional(),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
