import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            wasAlreadyAPrimaryUser: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeAccountlinkingUserLinkCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            accountsAlreadyLinked: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserPrimary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            wasAlreadyAPrimaryUser: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            user: Schema.optionalKey(AuthRecipeUserSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            accountsAlreadyLinked: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            user: Schema.optionalKey(AuthRecipeUserSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            description: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
            ),
            primaryUserId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
              }),
            ),
            user: Schema.optionalKey(AuthRecipeUserSchema),
            description: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserUnlink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            wasRecipeUserDeleted: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            wasLinked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          existingDeviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          newDeviceName: Schema.String.annotate({
            jsonSchemaExamples: ['A better name for my TOTP device'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_DEVICE_ERROR')) }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          ),
          skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            secret: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'] }),
            ),
            deviceName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d1'] })),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeTotpDeviceList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: StatusOKSchema,
            devices: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  period: Schema.optionalKey(Schema.Number),
                  skew: Schema.optionalKey(Schema.Number),
                  verified: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDeviceRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didDeviceExist: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
          allowUnverifiedDevices: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('INVALID_TOTP_ERROR')),
            currentNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            maxNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')) }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('LIMIT_REACHED_ERROR')),
            retryAfterMs: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [90000] }),
            ),
            currentNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            maxNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpDeviceVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            wasAlreadyVerified: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_DEVICE_ERROR')) }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('INVALID_TOTP_ERROR')),
            currentNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            maxNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('LIMIT_REACHED_ERROR')),
            retryAfterMs: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [90000] }),
            ),
            currentNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            maxNumberOfFailedAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUseridMap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: StatusOKSchema,
            superTokensUserId: UserIdSchema,
            externalUserId: Schema.String.annotate({ jsonSchemaExamples: ['externalId'] }),
            externalUserIdInfo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Info about external userId'] }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_MAPPING_ERROR')) }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          superTokensUserId: UserIdSchema,
          externalUserId: Schema.String.annotate({ jsonSchemaExamples: ['externalId'] }),
          externalUserIdInfo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Info about external userId'] }),
          ),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR')),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR')),
            doesSuperTokensUserIdExist: Schema.optionalKey(Schema.Boolean),
            doesExternalUserIdExist: Schema.optionalKey(Schema.Boolean),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMapRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          didMappingExist: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUseridExternalUserIdInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
          externalUserIdInfo: Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['new external userId info'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_MAPPING_ERROR')) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Schema.Struct({
            preAuthSessionId: PreAuthSessionIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            consumedDevice: Schema.optionalKey(
              Schema.Struct({
                preAuthSessionId: PreAuthSessionIdSchema,
                failedCodeInputAttemptCount: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                email: Schema.optionalKey(EmailSchema),
                phoneNumber: Schema.optionalKey(PhoneNumberSchema),
              }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR']),
            ),
            failedCodeInputAttemptCount: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            maximumCodeInputAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('RESTART_FLOW_ERROR')) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeConsume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Schema.Struct({
            preAuthSessionId: PreAuthSessionIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            createdNewUser: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            user: Schema.optionalKey(AuthRecipeUserSchema),
            recipeUserId: Schema.optionalKey(UserIdSchema),
            consumedDevice: Schema.optionalKey(
              Schema.Struct({
                preAuthSessionId: PreAuthSessionIdSchema,
                failedCodeInputAttemptCount: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                email: Schema.optionalKey(EmailSchema),
                phoneNumber: Schema.optionalKey(PhoneNumberSchema),
              }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR']),
            ),
            failedCodeInputAttemptCount: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            maximumCodeInputAttempts: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('RESTART_FLOW_ERROR')) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email: EmailSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }).annotate({ jsonSchemaExamples: [{ email: 'test@example.com' }] }),
          Schema.Struct({
            phoneNumber: PhoneNumberSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }),
          Schema.Struct({
            deviceId: DeviceIdSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
            codeId: Schema.optionalKey(CodeIdSchema),
            deviceId: Schema.optionalKey(DeviceIdSchema),
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
            linkCode: Schema.optionalKey(LinkCodeSchema),
            timeCreated: Schema.optionalKey(TimeCreatedSchema),
            codeLifetime: Schema.optionalKey(CodeLifetimeSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR']),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ codeId: CodeIdSchema }),
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSigninupCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          deviceId: Schema.optionalKey(DeviceIdSchema),
          preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          devices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
                failedCodeInputAttemptCount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                ),
                email: Schema.optionalKey(EmailSchema),
                phoneNumber: Schema.optionalKey(PhoneNumberSchema),
                codes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      codeId: Schema.optionalKey(CodeIdSchema),
                      timeCreated: Schema.optionalKey(TimeCreatedSchema),
                      codeLifetime: Schema.optionalKey(CodeLifetimeSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ email: EmailSchema }),
          Schema.Struct({ phoneNumber: PhoneNumberSchema }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: Schema.optionalKey(EmailSchema),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            user: Schema.optionalKey(AuthRecipeUserSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals([
                'UNKNOWN_USER_ID_ERROR',
                'UNKNOWN_EMAIL_ERROR',
                'UNKNOWN_PHONE_NUMBER_ERROR',
              ]),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            recipeUserId: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(Schema.NullOr(EmailSchema)),
            phoneNumber: Schema.optionalKey(Schema.NullOr(PhoneNumberSchema)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['userId'].every((key) => key in input))),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals([
                'OK',
                'UNKNOWN_USER_ID_ERROR',
                'EMAIL_ALREADY_EXISTS_ERROR',
                'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
              ]),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals([
                'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
                'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
              ]),
            ),
            reason: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            user: Schema.optionalKey(AuthRecipeUserSchema),
            recipeUserId: Schema.optionalKey(UserIdSchema),
          }),
          WrongCredentialsResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            user: Schema.optionalKey(AuthRecipeUserSchema),
            recipeUserId: Schema.optionalKey(UserIdSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          userId: Schema.optionalKey(UserIdSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            user: Schema.optionalKey(AuthRecipeUserSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.optionalKey(UserIdSchema),
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR']),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
            reason: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, email: EmailSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            token: Schema.optionalKey(TokenSchema),
          }),
          UnknownUserIdResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literal('token')),
          token: Schema.optionalKey(TokenSchema),
          newPassword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['newpassword123'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            userId: Schema.optionalKey(UserIdSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordhashImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          passwordHash: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['passwordHash'] }),
          ),
          hashingAlgorithm: Schema.optionalKey(
            Schema.Literals(['argon2', 'bcrypt', 'firebase_scrypt']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          user: Schema.optionalKey(AuthRecipeUserSchema),
          didUserAlreadyExist: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenSchema) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            userId: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(EmailSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
          thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
          email: Schema.optionalKey(ThirdPartyEmailSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            createdNewUser: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            user: Schema.optionalKey(AuthRecipeUserSchema),
            recipeUserId: Schema.optionalKey(UserIdSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
            reason: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
          thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            user: Schema.optionalKey(AuthRecipeUserSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR']),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUsersByEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ jsonSchemaExamples: ['john.doe@example.com'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          users: Schema.optionalKey(Schema.Array(AuthRecipeUserSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyToken: t.procedure
    .input(Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            token: Schema.optionalKey(TokenSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_VERIFIED_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove: t.procedure
    .input(Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literal('token')),
          token: Schema.optionalKey(TokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            userId: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(EmailSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserEmailVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          isVerified: Schema.optionalKey(IsVerifiedSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserEmailVerifyRemove: t.procedure
    .input(Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          metadata: Schema.optionalKey(UserMetadataSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUserMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(UserIdSchema),
          metadataUpdate: Schema.optionalKey(UserMetadataUpdateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          metadata: Schema.optionalKey(UserMetadataSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserMetadataRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(UserIdSchema) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUserRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didUserAlreadyHaveRole: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
          }),
          UnknownRoleResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserRoleRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didUserHaveRole: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
          }),
          UnknownRoleResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUserRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          roles: Schema.optionalKey(Schema.Array(RoleSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeRoleUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            users: Schema.optionalKey(Schema.Array(UserIdSchema)),
          }),
          UnknownRoleResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: RoleSchema,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          createdNewRole: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRolePermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            permissions: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
            ),
          }),
          UnknownRoleResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRolePermissionsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: RoleSchema,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          UnknownRoleResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipePermissionRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permission: Schema.String.annotate({ jsonSchemaExamples: ['permission'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRoleRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role: RoleSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          didRoleExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRoles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(UserIdSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
          userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
          enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
          useDynamicSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          session: Schema.optionalKey(SessionSchema),
          accessToken: Schema.optionalKey(CookieInfoSchema),
          refreshToken: Schema.optionalKey(CookieInfoSchema),
          antiCsrfToken: Schema.optionalKey(TokenSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
            userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
            userId: Schema.optionalKey(UserIdSchema),
            expiry: Schema.optionalKey(ExpirySchema),
            timeCreated: Schema.optionalKey(TimeCreatedSchema),
            sessionHandle: Schema.optionalKey(HandleSchema),
            tenantId: Schema.optionalKey(TenantIdSchema),
          }),
          UnauthorisedMessageResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSessionRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ sessionHandles: Schema.optionalKey(SessionHandlesSchema) }),
          Schema.Struct({
            userId: UserIdSchema,
            revokeAcrossAllTenants: Schema.optionalKey(Schema.Boolean),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          sessionHandlesRevoked: Schema.optionalKey(SessionHandlesSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.optionalKey(TokenSchema),
          enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
          doAntiCsrfCheck: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          checkDatabase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
              jsonSchemaExamples: [false],
            }),
          ),
          antiCsrfToken: Schema.optionalKey(TokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            session: Schema.optionalKey(SessionSchema),
            accessToken: Schema.optionalKey(CookieInfoSchema),
          }),
          UnauthorisedMessageResponseSchema,
          Schema.Struct({
            status: Schema.optionalKey(TryRefreshTokenResponseSchema),
            message: Schema.optionalKey(MessageSchema),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refreshToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          antiCsrfToken: Schema.optionalKey(TokenSchema),
          useDynamicSigningKey: Schema.Boolean,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            session: Schema.optionalKey(SessionSchema),
            accessToken: Schema.optionalKey(CookieInfoSchema),
            refreshToken: Schema.optionalKey(CookieInfoSchema),
            antiCsrfToken: Schema.optionalKey(TokenSchema),
          }),
          Schema.Struct({
            status: Schema.optionalKey(TokenTheftResponseSchema),
            session: Schema.optionalKey(
              Schema.Struct({
                handle: Schema.optionalKey(HandleSchema),
                userId: Schema.optionalKey(UserIdSchema),
              }),
            ),
          }),
          UnauthorisedMessageResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSessionUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          fetchAcrossAllTenants: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          sessionHandles: Schema.optionalKey(SessionHandlesSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRegenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.optionalKey(TokenSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            session: Schema.optionalKey(SessionSchema),
            accessToken: Schema.optionalKey(CookieInfoSchema),
          }),
          UnauthorisedMessageResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSessionData: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
          }),
          UnauthorisedMessageResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeSessionData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionHandle: Schema.optionalKey(HandleSchema),
          userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeJwt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(CreateJWTPayloadSchema),
          algorithm: Schema.optionalKey(CreateJWTAlgorithmSchema),
          jwksDomain: Schema.optionalKey(JwksDomainSchema),
          validity: Schema.optionalKey(JwtValiditySchema),
          useStaticSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            jwt: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                ],
              }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('UNSUPPORTED_ALGORITHM_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeJwtJwks: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literal('OK')),
          keys: Schema.optionalKey(Schema.Array(JwkSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdWellKnownJwksJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keys: Schema.optionalKey(Schema.Array(JwkSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
          }),
          UnauthorisedMessageResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionHandle: Schema.optionalKey(HandleSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
            ),
            newPassword: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
            ),
            newEmail: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
            ),
          }),
          Schema.Struct({
            userId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ue21r-fw32r3-d121-d1'] }),
            ),
            newPassword: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
            ),
            newEmail: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
            ),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('OK')),
            user: Schema.optionalKey(
              Schema.Struct({
                userId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['r23r-f235th54-g3413gf-r32dr2'] }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
                ),
                timeCreated: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [391238234792] }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('PASSWORD_WEAK_ERROR')),
            message: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['Your password must have at least 8 characters'],
              }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVALID_EMAIL_ERROR')) }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ERROR')) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('OK')),
            user: Schema.optionalKey(
              Schema.Struct({
                userId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['example-userid'] }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
                ),
                timeCreated: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [1231321231] }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('PASSWORD_WEAK_ERROR')),
            message: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['Your password must have at least 8 characters'],
              }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVALID_EMAIL_ERROR')) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          didUserExist: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literal('OK')),
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
                ),
                userId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['uf2323-f223r233-f23-f23-f2f32'] }),
                ),
                timeCreated: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
                ),
                isSuspended: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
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
  postAppidAppIdRecipeDashboardSessionVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['rf32f-f32342f-32f-323r2f3-23'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('OK')),
            email: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('USER_SUSPENDED_ERROR')),
            message: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                ],
              }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVAlID_SESSION_ERROR')) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSignin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('OK')),
            sessionId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('USER_SUSPENDED_ERROR')),
            message: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                ],
              }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('INVAlID_CREDENTIALS_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUserSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                userId: Schema.optionalKey(UserIdSchema),
                sessionId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['fni29f-f23f23-f2fq32qt-h35evf'] }),
                ),
                timeCreated: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
                ),
                expiry: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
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
  getAppidAppIdApiversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          websiteDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          apiDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://api.example.com'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['2.13']] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantId: t.procedure
    .output(Schema.toStandardSchemaV1(HelloResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdHello: t.procedure
    .output(Schema.toStandardSchemaV1(HelloResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdHello: t.procedure
    .output(Schema.toStandardSchemaV1(HelloResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdHello: t.procedure
    .output(Schema.toStandardSchemaV1(HelloResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdTenantIdHello: t.procedure
    .output(Schema.toStandardSchemaV1(HelloResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTelemetry: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            exists: Schema.optionalKey(Schema.Literal(true)),
            telemetryId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['99c87c72-1807-22d-9b39-7a88f95re56c'],
              }),
            ),
          }),
          Schema.Struct({
            exists: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [[false]] })),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecipeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
          ),
          includeAllTenants: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000000] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUsersCountActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ since: Schema.Number.annotate({ jsonSchemaExamples: [1679875200000] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100000] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecipeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
          ),
          paginationToken: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          timeJoinedOrder: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          phone: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [911234567890] })),
          recipe: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] }),
          ),
          provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['google'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          users: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ user: Schema.optionalKey(AuthRecipeUserSchema) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['user'].includes(key)),
                ),
              ),
            ),
          ),
          nextPaginationToken: Schema.optionalKey(PaginationTokenSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdUserRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          removeAllLinkedAccounts: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserSearchTags: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['email', 'phone', 'provider']] }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeFeatureflag: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          features: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['feature_1', 'feature_2']],
            }),
          ),
          usageStats: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeLicense: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            licenseKey: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('NO_LICENSE_KEY_FOUND_ERROR')),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdEeLicense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('MISSING_EE_FOLDER_ERROR')) }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('INVALID_LICENSE_KEY_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdEeLicense: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            user: Schema.optionalKey(AuthRecipeUserSchema),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')) }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersByAccountinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+911234567890'] }),
          ),
          thirdPartyId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['google'] }),
          ),
          thirdPartyUserId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          ),
          doUnionOfAccountInfo: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          users: Schema.optionalKey(Schema.Array(AuthRecipeUserSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRequestsStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(StatusOKSchema),
          atMinute: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [16382348] })),
          averageRequestsPerSecond: Schema.optionalKey(
            Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [10.5] })),
          ),
          peakRequestsPerSecond: Schema.optionalKey(
            Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ tenantId: TenantIdSchema })
          const M1 = TenantInputSchema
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenantV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ tenantId: TenantIdSchema })
          const M1 = TenantInputV2Schema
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenant: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
            const M1 = TenantConfigSchema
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
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('TENANT_NOT_FOUND_ERROR')) }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenantV2: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
            const M1 = TenantConfigV2Schema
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
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('TENANT_NOT_FOUND_ERROR')) }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeDashboardTenantCoreConfig: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: StatusOKSchema,
          config: Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['password_reset_token_lifetime'] }),
              ),
              valueType: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['string', 'number', 'boolean'])).annotate({
                  jsonSchemaExamples: ['number'],
                }),
              ),
              value: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                ).annotate({ jsonSchemaExamples: [3600000] }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                  ],
                }),
              ),
              isDifferentAcrossTenants: Schema.optionalKey(Schema.Boolean),
              possibleValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
              isNullable: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              defaultValue: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                ).annotate({ jsonSchemaExamples: [3600000] }),
              ),
              isPluginProperty: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              isPluginPropertyEditable: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeMultitenancyTenantRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenantId: TenantIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, tenants: Schema.Array(TenantConfigSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantListV2: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, tenants: Schema.Array(TenantConfigV2Schema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: ThirdPartyProviderConfigSchema,
          skipValidation: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
          Schema.Struct({
            status: Schema.Literal('CONFIG_VALIDATION_ERROR'),
            reason: Schema.String,
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ thirdPartyId: ThirdPartyIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didConfigExist: Schema.optionalKey(Schema.Boolean),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: StatusOKSchema, wasAlreadyAssociated: Schema.Boolean }),
          Schema.Struct({
            status: Schema.Literals([
              'UNKNOWN_USER_ID_ERROR',
              'EMAIL_ALREADY_EXISTS_ERROR',
              'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
              'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
            ]),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('ASSOCIATION_NOT_ALLOWED_ERROR')),
            reason: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, wasAssociated: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClients: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
            const M1 = OauthClientSchema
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
          OauthErrorSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthClients: t.procedure
    .input(Schema.toStandardSchemaV1(OauthClientSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
            const M1 = OauthClientSchema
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
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClients: t.procedure
    .input(Schema.toStandardSchemaV1(OauthClientSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
            const M1 = OauthClientSchema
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
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClientsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [250] }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          ),
          clientName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My App'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            clients: Schema.optionalKey(Schema.Array(OauthClientSchema)),
            nextPaginationToken: Schema.optionalKey(Schema.String),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClientsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            client: Schema.optionalKey(OauthClientSchema),
            requestedScope: Schema.optionalKey(Schema.Array(Schema.String)),
            requestedAudience: Schema.optionalKey(Schema.Array(Schema.String)),
            requestedClaims: Schema.optionalKey(
              Schema.Struct({
                idToken: Schema.optionalKey(
                  Schema.Struct({
                    property1: Schema.optionalKey(Schema.String),
                    property2: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
            loginHint: Schema.optionalKey(Schema.String),
            uiLocales: Schema.optionalKey(Schema.Array(Schema.String)),
            acrValues: Schema.optionalKey(Schema.Array(Schema.String)),
            subject: Schema.optionalKey(Schema.String),
            requestUrl: Schema.optionalKey(Schema.String),
            skip: Schema.optionalKey(Schema.Boolean),
            clientId: Schema.optionalKey(Schema.String),
            redirectUri: Schema.optionalKey(Schema.String),
            forceSubjectIdentifier: Schema.optionalKey(Schema.String),
            requestedAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
            context: Schema.optionalKey(Schema.Struct({})),
            sessionId: Schema.optionalKey(Schema.String),
            loginSessionId: Schema.optionalKey(Schema.String),
            loginChallenge: Schema.optionalKey(Schema.String),
            loginRequestedAt: Schema.optionalKey(Schema.String),
            consentRequestedAt: Schema.optionalKey(Schema.String),
            consentChallenge: Schema.optionalKey(Schema.String),
            consentSkip: Schema.optionalKey(Schema.Boolean),
            consentRemember: Schema.optionalKey(Schema.Boolean),
            consentRememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            consentError: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
              }),
            ),
            consentErrorDebug: Schema.optionalKey(Schema.String),
            consentErrorDescription: Schema.optionalKey(Schema.String),
            consentErrorHint: Schema.optionalKey(Schema.String),
            consentErrorCode: Schema.optionalKey(Schema.String),
            consentStatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            sessionIdToken: Schema.optionalKey(
              Schema.Struct({
                property1: Schema.optionalKey(Schema.String),
                property2: Schema.optionalKey(Schema.String),
              }),
            ),
            sessionAccessToken: Schema.optionalKey(
              Schema.Struct({
                property1: Schema.optionalKey(Schema.String),
                property2: Schema.optionalKey(Schema.String),
              }),
            ),
            sessionToken: Schema.optionalKey(
              Schema.Struct({
                property1: Schema.optionalKey(Schema.String),
                property2: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          context: Schema.optionalKey(Schema.Struct({})),
          grantAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
          grantScope: Schema.optionalKey(Schema.Array(Schema.String)),
          handledAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2019-08-24T14:15:22Z'] }),
          ),
          remember: Schema.optionalKey(Schema.Boolean),
          rememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          session: Schema.optionalKey(
            Schema.Struct({
              accessToken: Schema.optionalKey(Schema.Unknown),
              idToken: Schema.optionalKey(Schema.Unknown),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            redirectTo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/consent?...'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          error: Schema.optionalKey(Schema.String),
          errorDebug: Schema.optionalKey(Schema.String),
          errorDescription: Schema.optionalKey(Schema.String),
          errorHint: Schema.optionalKey(Schema.String),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            redirectTo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/consent?...'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            challenge: Schema.optionalKey(Schema.String),
            client: Schema.optionalKey(OauthClientSchema),
            oidcContext: Schema.optionalKey(
              Schema.Struct({
                acrValues: Schema.optionalKey(Schema.Array(Schema.String)),
                display: Schema.optionalKey(Schema.String),
                idTokenHintClaims: Schema.optionalKey(Schema.Struct({})),
                loginHint: Schema.optionalKey(Schema.String),
                uiLocales: Schema.optionalKey(Schema.Array(Schema.String)),
                requestUrl: Schema.optionalKey(Schema.String),
                requestedAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
                requestedScope: Schema.optionalKey(Schema.Array(Schema.String)),
                sessionId: Schema.optionalKey(Schema.String),
                skip: Schema.optionalKey(Schema.Boolean),
                subject: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          acr: Schema.optionalKey(Schema.String),
          amr: Schema.optionalKey(Schema.Array(Schema.String)),
          context: Schema.optionalKey(Schema.NullOr(Schema.String)),
          extendSessionLifespan: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          forceSubjectIdentifier: Schema.optionalKey(Schema.String),
          identityProviderSessionId: Schema.optionalKey(Schema.String),
          remember: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          rememberFor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          subject: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            redirectTo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/login?...'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          error: Schema.optionalKey(Schema.String),
          errorDebug: Schema.optionalKey(Schema.String),
          errorDescription: Schema.optionalKey(Schema.String),
          errorHint: Schema.optionalKey(Schema.String),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            redirectTo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/login?...'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            redirectTo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/logout?...'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthSessionRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionHandle: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokenRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokensRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
            const M1 = OauthClientSchema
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
          OauthErrorSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iss: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://api.auth.com'] }),
          ),
          inputBody: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
          useStaticSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          authorizationHeader: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bearer 1234567890'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: StatusOKSchema,
            access_token: Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
              ],
            }),
            expires_in: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3599] }),
            ),
            id_token: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
                ],
              }),
            ),
            refresh_token: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
                ],
              }),
            ),
            scope: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['openid offline_access'] }),
            ),
            token_type: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bearer'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthSessionsLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
            }),
          ),
          idTokenHint: Schema.optionalKey(Schema.String),
          postLogoutRedirectUri: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            redirectTo: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/logout?...'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthIntrospect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            active: Schema.optionalKey(Schema.Boolean),
            iat: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1740992368] }),
            ),
            exp: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1740995969] }),
            ),
            client_id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
              }),
            ),
            iss: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['http://localhost:3001/auth'] }),
            ),
            jti: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'],
              }),
            ),
            nbf: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1740992368] }),
            ),
            scp: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['openid', 'offline_access']],
              }),
            ),
            sub: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'],
              }),
            ),
            stt: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            sessionHandle: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'],
              }),
            ),
            rsub: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'],
              }),
            ),
            tId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['public'] })),
            gid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['575b7130-d982-4945-be49-3ecde2a49eaa'],
              }),
            ),
            token_type: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] }),
            ),
            token_use: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['access_token'] }),
            ),
          }),
          OauthErrorSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
