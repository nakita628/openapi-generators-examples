import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            wasAlreadyAPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeAccountlinkingUserLinkCheck: t.procedure
    .input(
      v.object({
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            accountsAlreadyLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
        v.partial(v.object({ status: v.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserPrimary: t.procedure
    .input(
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            wasAlreadyAPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            user: AuthRecipeUserSchema,
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserLink: t.procedure
    .input(
      v.object({
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            accountsAlreadyLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            user: AuthRecipeUserSchema,
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            description: v.string(),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            primaryUserId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
            ),
            user: AuthRecipeUserSchema,
            description: v.string(),
          }),
        ),
        v.partial(v.object({ status: v.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserUnlink: t.procedure
    .input(
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            wasRecipeUserDeleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            wasLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        existingDeviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
        newDeviceName: v.pipe(
          v.string(),
          v.metadata({ examples: ['A better name for my TOTP device'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema })),
        v.partial(v.object({ status: v.literal('UNKNOWN_DEVICE_ERROR') })),
        v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
        skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
        period: v.pipe(v.number(), v.metadata({ examples: [30] })),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            secret: v.pipe(v.string(), v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] })),
            deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeTotpDeviceList: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.union([
        v.object({
          status: StatusOKSchema,
          devices: v.optional(
            v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  period: v.number(),
                  skew: v.number(),
                  verified: v.boolean(),
                }),
              ),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDeviceRemove: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didDeviceExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpVerify: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
        allowUnverifiedDevices: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema })),
        v.partial(
          v.object({
            status: v.literal('INVALID_TOTP_ERROR'),
            currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
            maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
        v.partial(
          v.object({
            status: v.literal('LIMIT_REACHED_ERROR'),
            retryAfterMs: v.pipe(v.number(), v.metadata({ examples: [90000] })),
            currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
            maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpDeviceVerify: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
        totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            wasAlreadyVerified: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('UNKNOWN_DEVICE_ERROR') })),
        v.partial(
          v.object({
            status: v.literal('INVALID_TOTP_ERROR'),
            currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
            maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('LIMIT_REACHED_ERROR'),
            retryAfterMs: v.pipe(v.number(), v.metadata({ examples: [90000] })),
            currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
            maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUseridMap: t.procedure
    .input(
      v.object({
        userId: v.string(),
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
      }),
    )
    .output(
      v.union([
        v.object({
          status: StatusOKSchema,
          superTokensUserId: UserIdSchema,
          externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
          externalUserIdInfo: v.optional(
            v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
          ),
        }),
        v.partial(v.object({ status: v.literal('UNKNOWN_MAPPING_ERROR') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMap: t.procedure
    .input(
      v.object({
        superTokensUserId: UserIdSchema,
        externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
        externalUserIdInfo: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
        ),
        force: v.optional(v.boolean()),
      }),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema })),
        v.partial(v.object({ status: v.literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR') })),
        v.partial(
          v.object({
            status: v.literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR'),
            doesSuperTokensUserIdExist: v.boolean(),
            doesExternalUserIdExist: v.boolean(),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMapRemove: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        force: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, didMappingExist: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUseridExternalUserIdInfo: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        externalUserIdInfo: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['new external userId info'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema })),
        v.partial(v.object({ status: v.literal('UNKNOWN_MAPPING_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeCheck: t.procedure
    .input(
      v.union([
        v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        v.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            consumedDevice: v.object({
              preAuthSessionId: PreAuthSessionIdSchema,
              failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
              email: v.optional(EmailSchema),
              phoneNumber: v.optional(PhoneNumberSchema),
            }),
          }),
        ),
        v.partial(
          v.object({
            status: v.picklist([
              'INCORRECT_USER_INPUT_CODE_ERROR',
              'EXPIRED_USER_INPUT_CODE_ERROR',
            ]),
            failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
            maximumCodeInputAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('RESTART_FLOW_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeConsume: t.procedure
    .input(
      v.union([
        v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        v.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            createdNewUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            user: AuthRecipeUserSchema,
            recipeUserId: UserIdSchema,
            consumedDevice: v.object({
              preAuthSessionId: PreAuthSessionIdSchema,
              failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
              email: v.optional(EmailSchema),
              phoneNumber: v.optional(PhoneNumberSchema),
            }),
          }),
        ),
        v.partial(
          v.object({
            status: v.picklist([
              'INCORRECT_USER_INPUT_CODE_ERROR',
              'EXPIRED_USER_INPUT_CODE_ERROR',
            ]),
            failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
            maximumCodeInputAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('RESTART_FLOW_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCode: t.procedure
    .input(
      v.union([
        v.pipe(
          v.object({ email: EmailSchema, userInputCode: v.optional(UserInputCodeSchema) }),
          v.metadata({ examples: [{ email: 'test@example.com' }] }),
        ),
        v.object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: v.optional(UserInputCodeSchema),
        }),
        v.object({ deviceId: DeviceIdSchema, userInputCode: v.optional(UserInputCodeSchema) }),
      ]),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            preAuthSessionId: PreAuthSessionIdSchema,
            codeId: CodeIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
            linkCode: LinkCodeSchema,
            timeCreated: TimeCreatedSchema,
            codeLifetime: CodeLifetimeSchema,
          }),
        ),
        v.partial(
          v.object({
            status: v.picklist(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR']),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeRemove: t.procedure
    .input(
      v.union([
        v.object({ codeId: CodeIdSchema }),
        v.object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
    )
    .output(v.partial(v.object({ status: StatusOKSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSigninupCodes: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.string(),
          phoneNumber: PhoneNumberSchema,
          deviceId: DeviceIdSchema,
          preAuthSessionId: PreAuthSessionIdSchema,
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          devices: v.array(
            v.partial(
              v.object({
                preAuthSessionId: PreAuthSessionIdSchema,
                failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
                email: EmailSchema,
                phoneNumber: PhoneNumberSchema,
                codes: v.array(
                  v.partial(
                    v.object({
                      codeId: CodeIdSchema,
                      timeCreated: TimeCreatedSchema,
                      codeLifetime: CodeLifetimeSchema,
                    }),
                  ),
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
  postAppidAppIdTenantIdRecipeSigninupCodesRemove: t.procedure
    .input(
      v.union([v.object({ email: EmailSchema }), v.object({ phoneNumber: PhoneNumberSchema })]),
    )
    .output(v.partial(v.object({ status: StatusOKSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: EmailSchema,
          phoneNumber: PhoneNumberSchema,
        }),
      ),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
        v.partial(
          v.object({
            status: v.picklist([
              'UNKNOWN_USER_ID_ERROR',
              'UNKNOWN_EMAIL_ERROR',
              'UNKNOWN_PHONE_NUMBER_ERROR',
            ]),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          recipeUserId: v.optional(UserIdSchema),
          email: v.optional(v.nullable(EmailSchema)),
          phoneNumber: v.optional(v.nullable(PhoneNumberSchema)),
        }),
        v.check((input) => ['userId'].every((key) => key in input)),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: v.picklist([
              'OK',
              'UNKNOWN_USER_ID_ERROR',
              'EMAIL_ALREADY_EXISTS_ERROR',
              'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
            ]),
          }),
        ),
        v.partial(
          v.object({
            status: v.picklist([
              'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
              'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
            ]),
            reason: v.string(),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignin: t.procedure
    .input(v.partial(v.object({ email: EmailSchema, password: PasswordSchema })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            user: AuthRecipeUserSchema,
            recipeUserId: UserIdSchema,
          }),
        ),
        WrongCredentialsResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignup: t.procedure
    .input(v.partial(v.object({ email: EmailSchema, password: PasswordSchema })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            user: AuthRecipeUserSchema,
            recipeUserId: UserIdSchema,
          }),
        ),
        v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(v.partial(v.object({ email: EmailSchema, userId: UserIdSchema })))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
        v.partial(
          v.object({ status: v.picklist(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']) }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      v.partial(
        v.object({ recipeUserId: UserIdSchema, email: EmailSchema, password: PasswordSchema }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: v.picklist(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR']),
          }),
        ),
        v.partial(
          v.object({ status: v.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'), reason: v.string() }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetToken: t.procedure
    .input(v.object({ userId: UserIdSchema, email: EmailSchema }))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
        UnknownUserIdResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordReset: t.procedure
    .input(
      v.partial(
        v.object({
          method: v.literal('token'),
          token: TokenSchema,
          newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpassword123'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema })),
        v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordhashImport: t.procedure
    .input(
      v.partial(
        v.object({
          email: EmailSchema,
          passwordHash: v.pipe(v.string(), v.metadata({ examples: ['passwordHash'] })),
          hashingAlgorithm: v.picklist(['argon2', 'bcrypt', 'firebase_scrypt']),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          user: AuthRecipeUserSchema,
          didUserAlreadyExist: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume: t.procedure
    .input(v.partial(v.object({ token: TokenSchema })))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema })),
        v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninup: t.procedure
    .input(
      v.partial(
        v.object({
          thirdPartyId: ThirdPartyIdSchema,
          thirdPartyUserId: ThirdPartyUserIdSchema,
          email: ThirdPartyEmailSchema,
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            createdNewUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            user: AuthRecipeUserSchema,
            recipeUserId: UserIdSchema,
          }),
        ),
        v.partial(
          v.object({ status: v.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'), reason: v.string() }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          thirdPartyId: ThirdPartyIdSchema,
          thirdPartyUserId: ThirdPartyUserIdSchema,
        }),
      ),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
        v.partial(
          v.object({
            status: v.picklist(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR']),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUsersByEmail: t.procedure
    .input(
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['john.doe@example.com'] })) }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyToken: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
        v.partial(v.object({ status: v.literal('EMAIL_ALREADY_VERIFIED_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(v.partial(v.object({ status: v.literal('OK') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerify: t.procedure
    .input(v.partial(v.object({ method: v.literal('token'), token: TokenSchema })))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema })),
        v.partial(v.object({ status: v.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserEmailVerify: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] })),
        }),
      ),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, isVerified: IsVerifiedSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserEmailVerifyRemove: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(v.partial(v.object({ status: v.literal('OK') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserMetadata: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUserMetadata: t.procedure
    .input(v.partial(v.object({ userId: UserIdSchema, metadataUpdate: UserMetadataUpdateSchema })))
    .output(v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserMetadataRemove: t.procedure
    .input(v.partial(v.object({ userId: UserIdSchema })))
    .output(v.partial(v.object({ status: StatusOKSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUserRole: t.procedure
    .input(v.object({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didUserAlreadyHaveRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        UnknownRoleResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserRoleRemove: t.procedure
    .input(v.object({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didUserHaveRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        UnknownRoleResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUserRoles: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, roles: v.array(RoleSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeRoleUsers: t.procedure
    .input(v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, users: v.array(UserIdSchema) })),
        UnknownRoleResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeRole: t.procedure
    .input(
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          createdNewRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRolePermissions: t.procedure
    .input(v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            permissions: v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
          }),
        ),
        UnknownRoleResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRolePermissionsRemove: t.procedure
    .input(
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
    )
    .output(v.union([v.partial(v.object({ status: StatusOKSchema })), UnknownRoleResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipePermissionRoles: t.procedure
    .input(v.object({ permission: v.pipe(v.string(), v.metadata({ examples: ['permission'] })) }))
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRoleRemove: t.procedure
    .input(v.object({ role: RoleSchema }))
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          didRoleExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRoles: t.procedure
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSession: t.procedure
    .input(
      v.partial(
        v.object({
          userId: UserIdSchema,
          userDataInJWT: UserDataInJWTSchema,
          userDataInDatabase: UserDataInDatabaseSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          useDynamicSigningKey: v.pipe(
            v.boolean(),
            v.description(
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          session: SessionSchema,
          accessToken: CookieInfoSchema,
          refreshToken: CookieInfoSchema,
          antiCsrfToken: TokenSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSession: t.procedure
    .input(v.partial(v.object({ sessionHandle: HandleSchema })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            userDataInDatabase: UserDataInDatabaseSchema,
            userDataInJWT: UserDataInJWTSchema,
            userId: UserIdSchema,
            expiry: ExpirySchema,
            timeCreated: TimeCreatedSchema,
            sessionHandle: HandleSchema,
            tenantId: TenantIdSchema,
          }),
        ),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSessionRemove: t.procedure
    .input(
      v.union([
        v.partial(v.object({ sessionHandles: SessionHandlesSchema })),
        v.object({ userId: UserIdSchema, revokeAcrossAllTenants: v.optional(v.boolean()) }),
      ]),
    )
    .output(
      v.partial(v.object({ status: StatusOKSchema, sessionHandlesRevoked: SessionHandlesSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionVerify: t.procedure
    .input(
      v.partial(
        v.object({
          accessToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          doAntiCsrfCheck: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          checkDatabase: v.pipe(
            v.boolean(),
            v.description(
              'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
            ),
            v.metadata({ examples: [false] }),
          ),
          antiCsrfToken: TokenSchema,
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            session: SessionSchema,
            accessToken: CookieInfoSchema,
          }),
        ),
        UnauthorisedMessageResponseSchema,
        v.partial(v.object({ status: TryRefreshTokenResponseSchema, message: MessageSchema })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRefresh: t.procedure
    .input(
      v.object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: v.optional(TokenSchema),
        useDynamicSigningKey: v.boolean(),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            session: SessionSchema,
            accessToken: CookieInfoSchema,
            refreshToken: CookieInfoSchema,
            antiCsrfToken: TokenSchema,
          }),
        ),
        v.partial(
          v.object({
            status: TokenTheftResponseSchema,
            session: v.partial(v.object({ handle: HandleSchema, userId: UserIdSchema })),
          }),
        ),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSessionUser: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          fetchAcrossAllTenants: v.picklist(['true', 'false']),
        }),
      ),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, sessionHandles: SessionHandlesSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRegenerate: t.procedure
    .input(v.partial(v.object({ accessToken: TokenSchema, userDataInJWT: UserDataInJWTSchema })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            session: SessionSchema,
            accessToken: CookieInfoSchema,
          }),
        ),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSessionData: t.procedure
    .input(v.partial(v.object({ sessionHandle: HandleSchema })))
    .output(
      v.union([
        v.partial(
          v.object({ status: StatusOKSchema, userDataInDatabase: UserDataInDatabaseSchema }),
        ),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeSessionData: t.procedure
    .input(
      v.partial(
        v.object({ sessionHandle: HandleSchema, userDataInDatabase: UserDataInDatabaseSchema }),
      ),
    )
    .output(v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeJwt: t.procedure
    .input(
      v.partial(
        v.object({
          payload: CreateJWTPayloadSchema,
          algorithm: CreateJWTAlgorithmSchema,
          jwksDomain: JwksDomainSchema,
          validity: JwtValiditySchema,
          useStaticSigningKey: v.pipe(
            v.boolean(),
            v.description(
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            jwt: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                ],
              }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('UNSUPPORTED_ALGORITHM_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeJwtJwks: t.procedure
    .output(v.partial(v.object({ status: v.literal('OK'), keys: v.array(JwkSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdWellKnownJwksJson: t.procedure
    .output(v.partial(v.object({ keys: v.array(JwkSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(v.partial(v.object({ sessionHandle: HandleSchema })))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userDataInJWT: UserDataInJWTSchema })),
        UnauthorisedMessageResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(v.partial(v.object({ sessionHandle: HandleSchema, userDataInJWT: UserDataInJWTSchema })))
    .output(v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      v.union([
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
            newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
            newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
          }),
        ),
        v.partial(
          v.object({
            userId: v.pipe(v.string(), v.metadata({ examples: ['ue21r-fw32r3-d121-d1'] })),
            newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
            newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
          }),
        ),
      ]),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: v.literal('OK'),
            user: v.partial(
              v.object({
                userId: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['r23r-f235th54-g3413gf-r32dr2'] }),
                ),
                email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
                timeCreated: v.pipe(v.number(), v.metadata({ examples: [391238234792] })),
              }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
        v.partial(
          v.object({
            status: v.literal('PASSWORD_WEAK_ERROR'),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Your password must have at least 8 characters'] }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('INVALID_EMAIL_ERROR') })),
        v.partial(v.object({ status: v.literal('UNKNOWN_USER_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: v.literal('OK'),
            user: v.partial(
              v.object({
                userId: v.pipe(v.string(), v.metadata({ examples: ['example-userid'] })),
                email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
                timeCreated: v.pipe(v.number(), v.metadata({ examples: [1231321231] })),
              }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
        v.partial(
          v.object({
            status: v.literal('PASSWORD_WEAK_ERROR'),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Your password must have at least 8 characters'] }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('INVALID_EMAIL_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, didUserExist: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUsers: t.procedure
    .output(
      v.partial(
        v.object({
          status: v.literal('OK'),
          users: v.array(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
                userId: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['uf2323-f223r233-f23-f23-f2f32'] }),
                ),
                timeCreated: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
                isSuspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSessionVerify: t.procedure
    .input(
      v.partial(
        v.object({
          sessionId: v.pipe(v.string(), v.metadata({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(v.object({ status: v.literal('OK'), email: v.string() })),
        v.partial(
          v.object({
            status: v.literal('USER_SUSPENDED_ERROR'),
            message: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                ],
              }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('INVAlID_SESSION_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardSession: t.procedure
    .input(
      v.partial(
        v.object({
          sessionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ status: StatusOKSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSignin: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: v.literal('OK'),
            sessionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.partial(
          v.object({
            status: v.literal('USER_SUSPENDED_ERROR'),
            message: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                ],
              }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('INVAlID_CREDENTIALS_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUserSessions: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          sessions: v.array(
            v.partial(
              v.object({
                userId: UserIdSchema,
                sessionId: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] }),
                ),
                timeCreated: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
                expiry: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdApiversion: t.procedure
    .input(
      v.partial(
        v.object({
          websiteDomain: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
          apiDomain: v.pipe(v.string(), v.metadata({ examples: ['https://api.example.com'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ versions: v.array(v.pipe(v.string(), v.metadata({ examples: [['2.13']] }))) }),
      ),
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
      v.union([
        v.partial(
          v.object({
            exists: v.literal(true),
            telemetryId: v.pipe(
              v.string(),
              v.metadata({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] }),
            ),
          }),
        ),
        v.partial(v.object({ exists: v.pipe(v.boolean(), v.metadata({ examples: [[false]] })) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersCount: t.procedure
    .input(
      v.object({
        includeRecipeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
        ),
        includeAllTenants: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          count: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUsersCountActive: t.procedure
    .input(v.object({ since: v.pipe(v.number(), v.metadata({ examples: [1679875200000] })) }))
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          count: v.pipe(v.number(), v.metadata({ examples: [100000] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsers: t.procedure
    .input(
      v.partial(
        v.object({
          includeRecipeIds: v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
          paginationToken: v.string(),
          limit: v.number(),
          timeJoinedOrder: v.picklist(['ASC', 'DESC']),
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          phone: v.pipe(v.number(), v.metadata({ examples: [911234567890] })),
          recipe: v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] })),
          provider: v.pipe(v.string(), v.metadata({ examples: ['google'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          users: v.array(v.partial(v.strictObject({ user: AuthRecipeUserSchema }))),
          nextPaginationToken: PaginationTokenSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdUserRemove: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserSearchTags: t.procedure
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          tags: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['email', 'phone', 'provider']] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeFeatureflag: t.procedure
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          features: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['feature_1', 'feature_2']] }),
          ),
          usageStats: v.object({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeLicense: t.procedure
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            licenseKey: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('NO_LICENSE_KEY_FOUND_ERROR') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdEeLicense: t.procedure
    .input(
      v.partial(
        v.object({
          licenseKey: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema })),
        v.partial(v.object({ status: v.literal('MISSING_EE_FOLDER_ERROR') })),
        v.partial(v.object({ status: v.literal('INVALID_LICENSE_KEY_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdEeLicense: t.procedure
    .output(v.partial(v.object({ status: StatusOKSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserId: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
        v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersByAccountinfo: t.procedure
    .input(
      v.object({
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+911234567890'] }))),
        thirdPartyId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['google'] }))),
        thirdPartyUserId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234567890'] }))),
        doUnionOfAccountInfo: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRequestsStats: t.procedure
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          atMinute: v.pipe(v.number(), v.metadata({ examples: [16382348] })),
          averageRequestsPerSecond: v.array(v.pipe(v.number(), v.metadata({ examples: [10.5] }))),
          peakRequestsPerSecond: v.array(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenant: t.procedure
    .input(v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputSchema]))
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenantV2: t.procedure
    .input(v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputV2Schema]))
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenant: t.procedure
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), TenantConfigSchema]),
        v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenantV2: t.procedure
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), TenantConfigV2Schema]),
        v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeDashboardTenantCoreConfig: t.procedure
    .output(
      v.object({
        status: StatusOKSchema,
        config: v.array(
          v.partial(
            v.object({
              key: v.pipe(v.string(), v.metadata({ examples: ['password_reset_token_lifetime'] })),
              valueType: v.pipe(
                v.nullable(v.picklist(['string', 'number', 'boolean'])),
                v.metadata({ examples: ['number'] }),
              ),
              value: v.pipe(
                v.nullable(v.union([v.string(), v.number(), v.boolean()])),
                v.metadata({ examples: [3600000] }),
              ),
              description: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                  ],
                }),
              ),
              isDifferentAcrossTenants: v.boolean(),
              possibleValues: v.nullable(v.array(v.string())),
              isNullable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              defaultValue: v.pipe(
                v.nullable(v.union([v.string(), v.number(), v.boolean()])),
                v.metadata({ examples: [3600000] }),
              ),
              isPluginProperty: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              isPluginPropertyEditable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeMultitenancyTenantRemove: t.procedure
    .input(v.object({ tenantId: TenantIdSchema }))
    .output(v.object({ status: StatusOKSchema, didExist: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantList: t.procedure
    .output(v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantListV2: t.procedure
    .output(v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigV2Schema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty: t.procedure
    .input(
      v.object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.union([
        v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
        v.object({ status: v.literal('CONFIG_VALIDATION_ERROR'), reason: v.string() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove: t.procedure
    .input(v.object({ thirdPartyId: ThirdPartyIdSchema }))
    .output(v.union([v.partial(v.object({ status: StatusOKSchema, didConfigExist: v.boolean() }))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUser: t.procedure
    .input(v.object({ recipeUserId: UserIdSchema }))
    .output(
      v.union([
        v.object({ status: StatusOKSchema, wasAlreadyAssociated: v.boolean() }),
        v.object({
          status: v.picklist([
            'UNKNOWN_USER_ID_ERROR',
            'EMAIL_ALREADY_EXISTS_ERROR',
            'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
            'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
          ]),
        }),
        v.partial(
          v.object({ status: v.literal('ASSOCIATION_NOT_ALLOWED_ERROR'), reason: v.string() }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove: t.procedure
    .input(v.object({ recipeUserId: UserIdSchema }))
    .output(v.object({ status: StatusOKSchema, wasAssociated: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClients: t.procedure
    .input(v.object({ clientId: v.string() }))
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthClients: t.procedure
    .input(OauthClientSchema)
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClients: t.procedure
    .input(OauthClientSchema)
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClientsList: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [250] })),
          pageToken: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
          clientName: v.pipe(v.string(), v.metadata({ examples: ['My App'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            clients: v.array(OauthClientSchema),
            nextPaginationToken: v.string(),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClientsRemove: t.procedure
    .input(
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
          ),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsConsent: t.procedure
    .input(
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            client: OauthClientSchema,
            requestedScope: v.array(v.string()),
            requestedAudience: v.array(v.string()),
            requestedClaims: v.partial(
              v.object({
                idToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
              }),
            ),
            loginHint: v.string(),
            uiLocales: v.array(v.string()),
            acrValues: v.array(v.string()),
            subject: v.string(),
            requestUrl: v.string(),
            skip: v.boolean(),
            clientId: v.string(),
            redirectUri: v.string(),
            forceSubjectIdentifier: v.string(),
            requestedAccessTokenAudience: v.array(v.string()),
            context: v.object({}),
            sessionId: v.string(),
            loginSessionId: v.string(),
            loginChallenge: v.string(),
            loginRequestedAt: v.string(),
            consentRequestedAt: v.string(),
            consentChallenge: v.string(),
            consentSkip: v.boolean(),
            consentRemember: v.boolean(),
            consentRememberFor: v.pipe(v.number(), v.integer()),
            consentError: v.partial(v.object({ name: v.string(), description: v.string() })),
            consentErrorDebug: v.string(),
            consentErrorDescription: v.string(),
            consentErrorHint: v.string(),
            consentErrorCode: v.string(),
            consentStatusCode: v.pipe(v.number(), v.integer()),
            sessionIdToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
            sessionAccessToken: v.partial(
              v.object({ property1: v.string(), property2: v.string() }),
            ),
            sessionToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentAccept: t.procedure
    .input(
      v.object({
        consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
        context: v.optional(v.object({})),
        grantAccessTokenAudience: v.optional(v.array(v.string())),
        grantScope: v.optional(v.array(v.string())),
        handledAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-08-24T14:15:22Z'] }),
          ),
        ),
        remember: v.optional(v.boolean()),
        rememberFor: v.optional(v.pipe(v.number(), v.integer())),
        session: v.optional(v.partial(v.object({ accessToken: v.any(), idToken: v.any() }))),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            redirectTo: v.pipe(
              v.string(),
              v.metadata({ examples: ['{apiDomain}/oauth/consent?...'] }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentReject: t.procedure
    .input(
      v.object({
        consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
        error: v.optional(v.string()),
        errorDebug: v.optional(v.string()),
        errorDescription: v.optional(v.string()),
        errorHint: v.optional(v.string()),
        statusCode: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            redirectTo: v.pipe(
              v.string(),
              v.metadata({ examples: ['{apiDomain}/oauth/consent?...'] }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsLogin: t.procedure
    .input(
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            challenge: v.string(),
            client: OauthClientSchema,
            oidcContext: v.partial(
              v.object({
                acrValues: v.array(v.string()),
                display: v.string(),
                idTokenHintClaims: v.object({}),
                loginHint: v.string(),
                uiLocales: v.array(v.string()),
                requestUrl: v.string(),
                requestedAccessTokenAudience: v.array(v.string()),
                requestedScope: v.array(v.string()),
                sessionId: v.string(),
                skip: v.boolean(),
                subject: v.string(),
              }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginAccept: t.procedure
    .input(
      v.object({
        loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
        acr: v.optional(v.string()),
        amr: v.optional(v.array(v.string())),
        context: v.optional(v.nullable(v.string())),
        extendSessionLifespan: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        forceSubjectIdentifier: v.optional(v.string()),
        identityProviderSessionId: v.optional(v.string()),
        remember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        rememberFor: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
        subject: v.string(),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            redirectTo: v.pipe(
              v.string(),
              v.metadata({ examples: ['{apiDomain}/oauth/login?...'] }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginReject: t.procedure
    .input(
      v.object({
        loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
        error: v.optional(v.string()),
        errorDebug: v.optional(v.string()),
        errorDescription: v.optional(v.string()),
        errorHint: v.optional(v.string()),
        statusCode: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            redirectTo: v.pipe(
              v.string(),
              v.metadata({ examples: ['{apiDomain}/oauth/login?...'] }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutAccept: t.procedure
    .input(v.partial(v.object({ challenge: v.string() })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            redirectTo: v.pipe(
              v.string(),
              v.metadata({ examples: ['{apiDomain}/oauth/logout?...'] }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutReject: t.procedure
    .input(v.partial(v.object({ challenge: v.string() })))
    .output(v.union([v.partial(v.object({ status: StatusOKSchema })), OauthErrorSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthSessionRevoke: t.procedure
    .input(v.partial(v.object({ sessionHandle: v.string() })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokenRevoke: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokensRevoke: t.procedure
    .input(
      v.partial(
        v.object({
          client_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuth: t.procedure
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthToken: t.procedure
    .input(
      v.partial(
        v.object({
          iss: v.pipe(v.string(), v.metadata({ examples: ['https://api.auth.com'] })),
          inputBody: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
          useStaticSigningKey: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          authorizationHeader: v.pipe(v.string(), v.metadata({ examples: ['Bearer 1234567890'] })),
        }),
      ),
    )
    .output(
      v.union([
        v.object({
          status: StatusOKSchema,
          access_token: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
              ],
            }),
          ),
          expires_in: v.optional(
            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3599] })),
          ),
          id_token: v.optional(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
                ],
              }),
            ),
          ),
          refresh_token: v.optional(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
                ],
              }),
            ),
          ),
          scope: v.optional(
            v.pipe(v.string(), v.metadata({ examples: ['openid offline_access'] })),
          ),
          token_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bearer'] }))),
        }),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthSessionsLogout: t.procedure
    .input(
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
          idTokenHint: v.string(),
          postLogoutRedirectUri: v.string(),
          state: v.string(),
        }),
      ),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            redirectTo: v.pipe(
              v.string(),
              v.metadata({ examples: ['{apiDomain}/oauth/logout?...'] }),
            ),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthIntrospect: t.procedure
    .input(v.object({ token: v.string() }))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            active: v.boolean(),
            iat: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1740992368] })),
            exp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1740995969] })),
            client_id: v.pipe(
              v.string(),
              v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
            ),
            iss: v.pipe(v.string(), v.metadata({ examples: ['http://localhost:3001/auth'] })),
            jti: v.pipe(
              v.string(),
              v.metadata({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] }),
            ),
            nbf: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1740992368] })),
            scp: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['openid', 'offline_access']] }),
            ),
            sub: v.pipe(
              v.string(),
              v.metadata({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
            ),
            stt: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            sessionHandle: v.pipe(
              v.string(),
              v.metadata({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] }),
            ),
            rsub: v.pipe(
              v.string(),
              v.metadata({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
            ),
            tId: v.pipe(v.string(), v.metadata({ examples: ['public'] })),
            gid: v.pipe(
              v.string(),
              v.metadata({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] }),
            ),
            token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
            token_use: v.pipe(v.string(), v.metadata({ examples: ['access_token'] })),
          }),
        ),
        OauthErrorSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
