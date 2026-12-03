import { os } from '@orpc/server'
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

export const getAppidAppIdRecipeAccountlinkingUserPrimaryCheck = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/accountlinking/user/primary/check',
    tags: ['Account Linking Recipe'],
    description: 'Check if primary user can be created for given user id\n',
    successDescription: 'Indicates success with the status and canCreatePrimaryUser properties',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeAccountlinkingUserLinkCheck = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/accountlinking/user/link/check',
    tags: ['Account Linking Recipe'],
    description: 'Check if accounts can be linked for given primary and recipe user id\n',
    successDescription: 'Indicates success with the status prop',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeAccountlinkingUserPrimary = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/accountlinking/user/primary',
    tags: ['Account Linking Recipe'],
    description: 'Create a primary user for given user id\n',
    successDescription: 'Indicates success with the status and primaryUserId properties',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeAccountlinkingUserLink = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/accountlinking/user/link',
    tags: ['Account Linking Recipe'],
    description: 'Link accounts for given primary and recipe user id\n',
    successDescription: 'Indicates success with the status and accountsAlreadyLinked properties',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeAccountlinkingUserUnlink = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/accountlinking/user/unlink',
    tags: ['Account Linking Recipe'],
    description: 'Unlink accounts for given recipe user id\n',
    successDescription: 'Indicates success with the status and accountsUnlinked properties',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeTotpDevice = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/totp/device',
    tags: ['Totp Recipe'],
    description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
    successDescription: 'Indicates success with the status and secret properties',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeTotpDevice = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/totp/device',
    tags: ['Totp Recipe'],
    description: 'Update the name of a TOTP device for a user.\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeTotpDeviceList = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/totp/device/list',
    tags: ['Totp Recipe'],
    description: 'Retrieve a list of TOTP devices for a user.\n',
    successDescription: 'Retrives all TOTP devices',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeTotpDeviceRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/totp/device/remove',
    tags: ['Totp Recipe'],
    description:
      'Remove a TOTP device for a user. If all devices are removed, TOTP is disabled for the user.\n',
    successDescription: 'Indicates success with the status property',
  })
  .input(
    z.object({ userId: UserIdSchema, deviceName: z.string().meta({ examples: ['My Authy App'] }) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeTotpVerify = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/totp/verify',
    tags: ['Totp Recipe'],
    description: 'Check if a TOTP code is valid against any of the TOTP devices for a user.\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeTotpDeviceVerify = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    tags: ['Totp Recipe'],
    description:
      'Mark a TOTP device as verified if the given TOTP code is valid for that device.\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeUseridMap = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/userid/map',
    tags: ['UserIdMapping Recipe'],
    description: 'Retrieve a UserIdMapping\n',
    successDescription: 'Retrives a userId mapping',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeUseridMap = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/userid/map',
    tags: ['UserIdMapping Recipe'],
    description: 'Create a mapping between a SuperTokens userId and an external userId.\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeUseridMapRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/userid/map/remove',
    tags: ['UserIdMapping Recipe'],
    description: 'Delete a mapping between a SuperTokens userId and an external userId.\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeUseridExternalUserIdInfo = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/userid/external-user-id-info',
    tags: ['UserIdMapping Recipe'],
    description: 'Update or delete externalUserIdInfo\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSigninupCodeCheck = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    tags: ['Passwordless Recipe'],
    description:
      'Tries to check if the passed userInputCode+deviceId combo or the linkCode is valid\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSigninupCodeConsume = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    tags: ['Passwordless Recipe'],
    description:
      'Tries to consume the passed userInputCode+deviceId combo or the linkCode to sign the user in\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSigninupCode = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signinup/code',
    tags: ['Passwordless Recipe'],
    description:
      'Starts a sign in process by requesting a linkCode and a deviceId + userInputCode combination the user can use to sign in.\nPassing the optional deviceId signifies a resend code flow.\n',
    successDescription: 'Starts the passwordless login process',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSigninupCodeRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    tags: ['Passwordless Recipe'],
    description: 'Revokes a code by id\n',
    successDescription: 'The operation was successful',
  })
  .input(
    z.xor([
      z.object({ codeId: CodeIdSchema }),
      z.object({ preAuthSessionId: PreAuthSessionIdSchema }),
    ]),
  )
  .output(z.object({ status: StatusOKSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeSigninupCodes = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    tags: ['Passwordless Recipe'],
    description: 'Lists all active passwordless codes of the user\n',
    successDescription: 'List of all active passwordless codes of the user',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSigninupCodesRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    tags: ['Passwordless Recipe'],
    description: 'Revokes all codes issued for the user\n',
    successDescription: 'The operation was successful',
  })
  .input(z.xor([z.object({ email: EmailSchema }), z.object({ phoneNumber: PhoneNumberSchema })]))
  .output(z.object({ status: StatusOKSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeUser = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    tags: ['Passwordless Recipe'],
    description:
      "Get a user's information.\n\nAPI is tenant specific if querying by email or phone number.\nIf querying by userId, tenantId will be ignored.\n\nNote that there is an invisible character at the end of the path, this was to avoid a conflict with the OpenAPI spec.\n",
    deprecated: true,
    successDescription: "Get a user's information.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdTenantIdRecipeUser = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    tags: ['Passwordless Recipe'],
    description:
      "Update a user's information.\nIf the email or phoneNumber is set to null the previous value will be deleted. If they are not set (i.e., undefined/missing from the request), they are left as-is.\n",
    successDescription: "update user's information",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSignin = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signin',
    tags: ['EmailPassword Recipe'],
    description: 'Signin a user with email ID and password\n',
    successDescription: 'signin response',
  })
  .input(z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSignup = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signup',
    tags: ['EmailPassword Recipe'],
    description: 'Signup a user with email ID and password\n',
    successDescription: 'signup response',
  })
  .input(z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeUser = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/user',
    tags: ['EmailPassword Recipe'],
    description:
      "Get a user's information\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n",
    deprecated: true,
    successDescription: "get user's information",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdTenantIdRecipeUser = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/<tenantId>/recipe/user',
    tags: ['EmailPassword Recipe'],
    description: "Update a user's information\n",
    successDescription: "update user's information",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserPasswordResetToken = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    tags: ['EmailPassword Recipe'],
    description: 'Generate a new reset password token for this user\n',
    successDescription: 'Generate a new reset password token for this user',
  })
  .input(z.object({ userId: UserIdSchema, email: EmailSchema }))
  .output(
    z.xor([
      z.object({ status: StatusOKSchema.exactOptional(), token: TokenSchema.exactOptional() }),
      UnknownUserIdResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserPasswordReset = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    tags: ['EmailPassword Recipe'],
    description: 'Reset a password using password reset token\n',
    deprecated: true,
    successDescription: 'Reset a password using password reset token',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserPasswordhashImport = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    tags: ['EmailPassword Recipe'],
    description: 'Import a user with email ID and password hash\n',
    successDescription: 'import user response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    tags: ['EmailPassword Recipe'],
    description: 'Consume a password reset token\n',
    successDescription: 'Consume a password reset token',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSigninup = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/signinup',
    tags: ['ThirdParty Recipe'],
    description: 'Signin/up a user\n',
    successDescription: 'Signin/up a user',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeUser = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/user⠀',
    tags: ['ThirdParty Recipe'],
    description:
      "Get a user's information.\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n\nNote that there is an invisible character at the end of the path, this was to avoid a conflict with the OpenAPI spec.\n",
    deprecated: true,
    successDescription: "Get a user's information.",
  })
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
        status: z.enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR']).exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeUsersByEmail = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/users/by-email',
    tags: ['ThirdParty Recipe'],
    description: 'Get all users accounts associated with given email\n',
    deprecated: true,
    successDescription: 'Get all users associated with given email',
  })
  .input(z.object({ email: z.string().meta({ examples: ['john.doe@example.com'] }) }))
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      users: z.array(AuthRecipeUserSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserEmailVerifyToken = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    tags: ['EmailVerification Recipe'],
    description: 'Generate a new email verification token for this user\n',
    successDescription: 'Generate a new email verification token for this user',
  })
  .input(EmailVerificationVerifyTokenRequestSchema)
  .output(
    z.xor([
      z.object({ status: StatusOKSchema.exactOptional(), token: TokenSchema.exactOptional() }),
      z.object({ status: z.literal('EMAIL_ALREADY_VERIFIED_ERROR').exactOptional() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    tags: ['EmailVerification Recipe'],
    description: 'Remove all unused email verification tokens for this user\n',
    successDescription: 'OK response',
  })
  .input(EmailVerificationVerifyTokenRequestSchema)
  .output(z.object({ status: z.literal('OK').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserEmailVerify = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    tags: ['EmailVerification Recipe'],
    description: 'Verify an email\n',
    successDescription: 'Verify an email',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeUserEmailVerify = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/user/email/verify',
    tags: ['EmailVerification Recipe'],
    description: 'Check if an email is verified\n',
    successDescription: 'Verify an email',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeUserEmailVerifyRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/user/email/verify/remove',
    tags: ['EmailVerification Recipe'],
    description: 'Unverify an email\n',
    successDescription: 'OK response',
  })
  .input(EmailVerificationVerifyTokenRequestSchema)
  .output(z.object({ status: z.literal('OK').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeUserMetadata = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/user/metadata',
    tags: ['User Metadata Recipe'],
    description: 'Gets the stored metadata object of the user\n',
    successDescription: 'The operation was successful',
  })
  .input(
    z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
  )
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      metadata: UserMetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeUserMetadata = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/user/metadata',
    tags: ['User Metadata Recipe'],
    description:
      'Updates the metadata object stored about the user by doing a shallow merge of the stored and the update JSONs\nand removing properties set to null on the root level of the update object. The merged object is then reserialized and stored.\n\ne.g.:\n  - stored: `{ "preferences": { "theme":"dark" }, "notifications": { "email": true }, "todos": ["example"] }`\n\n  - update: `{ "notifications": { "sms": true }, "todos": null }`\n\n  - result: `{ "preferences": { "theme":"dark" }, "notifications": { "sms": true } }`\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeUserMetadataRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/user/metadata/remove',
    tags: ['User Metadata Recipe'],
    description: 'Removes the entire metadata JSON stored about the user.\n',
    successDescription: 'The operation was successful',
  })
  .input(z.object({ userId: UserIdSchema.exactOptional() }))
  .output(z.object({ status: StatusOKSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdTenantIdRecipeUserRole = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/<tenantId>/recipe/user/role',
    tags: ['User Roles Recipe'],
    description: 'Creates a User Role mapping\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeUserRoleRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    tags: ['User Roles Recipe'],
    description: 'Removes a User Role mapping\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeUserRoles = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/user/roles',
    tags: ['User Roles Recipe'],
    description: 'Retrive the roles associated with the user.\n',
    successDescription: 'The operation was successful',
  })
  .input(
    z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
  )
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      roles: z.array(RoleSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeRoleUsers = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/role/users',
    tags: ['User Roles Recipe'],
    description: 'Retrive the users associated with the role.\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeRole = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/role',
    tags: ['User Roles Recipe'],
    description: 'Creates a role with permissions, can also be used to add permissions to a role\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeRolePermissions = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/role/permissions',
    tags: ['User Roles Recipe'],
    description: 'Retrive the permissions associated with a role\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeRolePermissionsRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/role/permissions/remove',
    tags: ['User Roles Recipe'],
    description:
      'Removes permissions mapped to a role, if no permissions are passed all permissions mapped to the role are removed\n',
    successDescription: 'The operation was successful',
  })
  .input(
    z.object({
      role: RoleSchema,
      permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
    }),
  )
  .output(z.xor([z.object({ status: StatusOKSchema.exactOptional() }), UnknownRoleResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipePermissionRoles = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/permission/roles',
    tags: ['User Roles Recipe'],
    description: 'Retrive the roles associated with the permission\n',
    successDescription: 'The operation was successful',
  })
  .input(z.object({ permission: z.string().meta({ examples: ['permission'] }) }))
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeRoleRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/role/remove',
    tags: ['User Roles Recipe'],
    description: 'Deletes a role\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeRoles = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/roles',
    tags: ['User Roles Recipe'],
    description: 'Retrive all created roles\n',
    successDescription: 'The operation was successful',
  })
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSession = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/session',
    tags: ['Session Recipe'],
    description: 'Create a new Session\n',
    successDescription: 'Create a new Session',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeSession = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/session',
    tags: ['Session Recipe'],
    description: 'Get user and session information for a given session handle\n',
    successDescription: 'Get user and session information for a given session handle',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeSessionRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/session/remove',
    tags: ['Session Recipe'],
    description:
      'Delete a sesion\n\nIf revoking session by `userId`, the sessions are cleared across all tenants by default.\n\nNote: If `revokeAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
    successDescription: 'Delete a session',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeSessionVerify = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/session/verify',
    tags: ['Session Recipe'],
    description: 'Verify a Session\n',
    successDescription: 'Verify a session',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeSessionRefresh = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/session/refresh',
    tags: ['Session Recipe'],
    description: 'Refresh a Session\n',
    successDescription: 'Refresh a session',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeSessionUser = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/session/user',
    tags: ['Session Recipe'],
    description:
      'Get session handles for a user\n\nBy default, the session handles are fetched across all tenants. Set `fetchAcrossAllTenants` to `false` to get sessionHandles for the user for a particular tenant.\n\nNote: If `fetchAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
    successDescription: 'Get user Session Handles',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeSessionRegenerate = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/session/regenerate',
    tags: ['Session Recipe'],
    description: 'Regenerate a session\n',
    successDescription: 'Regenerate user session',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeSessionData = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/session/data',
    tags: ['Session Recipe'],
    description: 'Get session data\n',
    deprecated: true,
    successDescription: 'Get Session Data',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeSessionData = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/session/data',
    tags: ['Session Recipe'],
    description: 'Change session data\n',
    successDescription: 'Change Session Data',
  })
  .input(
    z.object({
      sessionHandle: HandleSchema.exactOptional(),
      userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
    }),
  )
  .output(z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeJwt = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/jwt',
    tags: ['JWT Recipe'],
    description: 'Create a signed JWT\n',
    successDescription: 'Create a signed JWT',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeJwtJwks = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/jwt/jwks',
    tags: ['JWT Recipe'],
    description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
    deprecated: true,
    successDescription:
      'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
  })
  .output(
    z.object({ status: z.literal('OK').exactOptional(), keys: z.array(JwkSchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdWellKnownJwksJson = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/.well-known/jwks.json',
    tags: ['Core'],
    description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
    successDescription:
      'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
  })
  .output(z.object({ keys: z.array(JwkSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeJwtData = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/jwt/data',
    tags: ['Session Recipe'],
    description: 'Get JWT data for a session\n',
    deprecated: true,
    successDescription: 'Get JWT Data',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdTenantIdRecipeJwtData = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/<tenantId>/recipe/jwt/data',
    tags: ['Session Recipe'],
    description: 'Change JWT data for a session\n',
    successDescription: 'Change JWT Data for a session',
  })
  .input(
    z.object({
      sessionHandle: HandleSchema.exactOptional(),
      userDataInJWT: UserDataInJWTSchema.exactOptional(),
    }),
  )
  .output(z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeDashboardUser = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/dashboard/user',
    tags: ['Dashboard Recipe'],
    description: 'Create a dashboard user\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeDashboardUser = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/dashboard/user',
    tags: ['Dashboard Recipe'],
    description: "Update a user's email or password\n",
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppidAppIdRecipeDashboardUser = os
  .route({
    method: 'DELETE',
    path: '/appid-<appId>/recipe/dashboard/user',
    tags: ['Dashboard Recipe'],
    description: 'Delete a dashboard user with their userId or email\n',
    successDescription: 'Indicates success with the status property',
  })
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
    z.object({ status: StatusOKSchema.exactOptional(), didUserExist: z.boolean().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeDashboardUsers = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/dashboard/users',
    tags: ['Dashboard Recipe'],
    description: 'Get a list of call the dashboard users\n',
    successDescription: 'get a list of dashboard users',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeDashboardSessionVerify = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/dashboard/session/verify',
    tags: ['Dashboard Recipe'],
    description: "Verify a Dashboard user's sessionId\n",
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppidAppIdRecipeDashboardSession = os
  .route({
    method: 'DELETE',
    path: '/appid-<appId>/recipe/dashboard/session',
    tags: ['Dashboard Recipe'],
    description: "Revoke a Dashboard user's session\n",
    successDescription: 'Indicates success with the status property',
  })
  .input(
    z.object({
      sessionId: z
        .string()
        .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ status: StatusOKSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeDashboardSignin = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/dashboard/signin',
    tags: ['Dashboard Recipe'],
    description: 'Signin a Dashboard user\n',
    successDescription: 'Indicates success with the status property',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeDashboardUserSessions = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/dashboard/user/sessions',
    tags: ['Dashboard Recipe'],
    description: 'Get a list of the sessions for the dashboard user\n',
    successDescription: 'get a list of sessions for dashboard user',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdApiversion = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/apiversion',
    tags: ['Core'],
    description: 'Get a list of compatible CDI versions\n',
    successDescription: 'get api version',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantId = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/',
    tags: ['Core'],
    description: 'Return a simple hello message\n',
    successDescription: 'return a simple hello message',
  })
  .output(HelloResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdHello = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/hello',
    tags: ['Core'],
    description: 'Return a simple hello message\n',
    successDescription: 'return a simple hello message',
  })
  .output(HelloResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdHello = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/hello',
    tags: ['Core'],
    description: 'Return a simple hello message\n',
    successDescription: 'return a simple hello message',
  })
  .output(HelloResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdTenantIdHello = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/<tenantId>/hello',
    tags: ['Core'],
    description: 'Return a simple hello message\n',
    successDescription: 'return a simple hello message',
  })
  .output(HelloResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppidAppIdTenantIdHello = os
  .route({
    method: 'DELETE',
    path: '/appid-<appId>/<tenantId>/hello',
    tags: ['Core'],
    description: 'Return a simple hello message\n',
    successDescription: 'return a simple hello message',
  })
  .output(HelloResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTelemetry = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/telemetry',
    tags: ['Core'],
    description: 'Returns the telemetryID if it exists\n',
    successDescription: 'Returns the telemetryID if it exists',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdUsersCount = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/users/count',
    tags: ['Core'],
    description:
      'Get number of users.\n\nAPI is tenant specific if `includeAllTenants` is false.\nElse, `tenantId` is ignored.\n',
    successDescription: 'Get number of users',
  })
  .input(
    z.object({
      includeRecipeIds: z
        .string()
        .meta({ examples: ['val1,val2,val3..'] })
        .exactOptional(),
      includeAllTenants: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdUsersCountActive = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/users/count/active',
    tags: ['Core'],
    description: 'Get number of active users.\n',
    successDescription: 'Get number of active users',
  })
  .input(
    z.object({
      since: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1679875200000] }),
    }),
  )
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      count: z
        .number()
        .meta({ examples: [100000] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdUsers = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/users',
    tags: ['Core'],
    description: 'User Pagination\n',
    successDescription: 'User Pagination',
  })
  .input(
    z.object({
      includeRecipeIds: z
        .string()
        .meta({ examples: ['val1,val2,val3..'] })
        .exactOptional(),
      paginationToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      timeJoinedOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      email: z
        .string()
        .meta({ examples: ['test@example.com'] })
        .exactOptional(),
      phone: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdUserRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/user/remove',
    tags: ['Core'],
    description: 'Delete user\n',
    successDescription:
      "Returns OK if the operation succeeded (even if the user didn't exist before the call)",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdUserSearchTags = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/user/search/tags',
    tags: ['Core'],
    description: 'Retrieve available tags for search\n',
    successDescription: 'Returns available tags for search',
  })
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      tags: z
        .array(z.string().meta({ examples: [['email', 'phone', 'provider']] }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdEeFeatureflag = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/ee/featureflag',
    tags: ['Core'],
    description: 'Get a list of the enabled enterprise features\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdEeLicense = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/ee/license',
    tags: ['Core'],
    description: 'Retrieve license key\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdEeLicense = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/ee/license',
    tags: ['Core'],
    description: 'Set or sync license key\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppidAppIdEeLicense = os
  .route({
    method: 'DELETE',
    path: '/appid-<appId>/ee/license',
    tags: ['Core'],
    description: 'Delete license key\n',
    successDescription: 'The operation was successful',
  })
  .output(z.object({ status: StatusOKSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdUserId = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/user/id',
    tags: ['Core'],
    description: 'Get user id from email or phone number\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdUsersByAccountinfo = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/users/by-accountinfo',
    tags: ['Core'],
    description: 'Get users by email, phoneNumber or thirdParty info\n',
    successDescription: 'The operation was successful',
  })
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
      doUnionOfAccountInfo: z.stringbool().meta({ examples: [true] }),
    }),
  )
  .output(
    z.object({
      status: StatusOKSchema.exactOptional(),
      users: z.array(AuthRecipeUserSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRequestsStats = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/requests/stats',
    tags: ['Core'],
    description:
      'Get requests stats for last 24 hours\n\n`averageRequestsPerSecond` and `peakRequestsPerSecond` would countain `1440` values corresponding to `now - 1440 minutes` until `now - 1 minute`.\n\nA value of `-1` would mean that there is no data for that minute.\n',
    successDescription: 'The operation was successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeMultitenancyTenant = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/multitenancy/tenant',
    tags: ['Multitenancy Recipe'],
    description:
      'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nIf creating a new tenant, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n',
    deprecated: true,
    successDescription: 'Create or Update tenant result',
  })
  .input(z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputSchema))
  .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeMultitenancyTenantV2 = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/multitenancy/tenant/v2',
    tags: ['Multitenancy Recipe'],
    description:
      "Creates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the tenant.\n- `[]` (empty array): No login methods will be enabled for the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the tenant. For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new tenant, all the login methods will be disabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the tenant must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n",
    successDescription: 'Create or Update tenant result',
  })
  .input(z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputV2Schema))
  .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeMultitenancyTenant = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    tags: ['Multitenancy Recipe'],
    description:
      "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a tenant config of the tenant specified by the url prefix.\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n",
    deprecated: true,
    successDescription: 'Tenant config result',
  })
  .output(
    z.xor([
      z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), TenantConfigSchema),
      z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeMultitenancyTenantV2 = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    tags: ['Multitenancy Recipe'],
    description:
      'Get a tenant config of the tenant specified by the url prefix.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n',
    successDescription: 'Tenant config result',
  })
  .output(
    z.xor([
      z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), TenantConfigV2Schema),
      z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdTenantIdRecipeDashboardTenantCoreConfig = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    tags: ['Dashboard Recipe'],
    description:
      'Get the core config of the tenant specified by the url prefix, along with the metadata of each of the fields.\n',
    successDescription: 'Tenant core config result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeMultitenancyTenantRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/multitenancy/tenant/remove',
    tags: ['Multitenancy Recipe'],
    description: 'Delete a tenant.\n\nRequest must originate from public tenant.\n',
    successDescription: 'Remove tenant result',
  })
  .input(z.object({ tenantId: TenantIdSchema }))
  .output(z.object({ status: StatusOKSchema, didExist: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeMultitenancyTenantList = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/multitenancy/tenant/list',
    tags: ['Multitenancy Recipe'],
    description:
      "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all tenants in an app.\n\nRequest must originate from public tenant.\n",
    deprecated: true,
    successDescription: 'List of tenants',
  })
  .output(z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeMultitenancyTenantListV2 = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    tags: ['Multitenancy Recipe'],
    description:
      'Get a list of all tenants in an app.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public tenant.\n',
    successDescription: 'List of tenants',
  })
  .output(z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigV2Schema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    tags: ['Multitenancy Recipe'],
    description:
      'Creates or updates ThirdParty Provider Config for a tenant.\n\nIf `skipValidation` is set to true, the config will be saved without any validation.\n\nIf the config already exists for the given `tenantId` and `thirdPartyId`, the config in the core will be completely replaced with the config provided in the request body.\n\n**Validations done by the core:**\n\n`thirdPartyId` and `name` are required\n\nCommon to all providers:\n  - `clients` list:\n    - can be undefined or empty\n    - if contains 1 element, clientType can be empty or undefined\n    - if contains more than 1 element, clientType must be defined and unique\n  - for each element in `clients`:\n    - `clientId` must not be empty\n\nBuilt-in provider\'s specific validation is invoked if the `thirdPartyId` starts with the provider\'s id\n\nApple (id: apple):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `clientSecret` must be empty or undefined\n      - `additionalConfig` should contain the following keys:\n        - `keyId` must be a non empty string\n        - `teamId` must be a non empty string\n        - `privateKey` must be a non empty string\n\nGoogle Workspaces (id: google-workspaces):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `additionalConfig` may contain the key `hd`\n        - `hd` is optional\n        - if specified, it must be either `"*"`, or a valid domain\n\nBoxy SAML (id: boxy-saml):\n  - `clients`\n    - `additionalConfig` in the each element must contain `boxyURL` and must be non-empty string\n',
    successDescription: 'Create or Update result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    tags: ['Multitenancy Recipe'],
    description: 'Delete ThirdParty Provider config for a tenant.\n',
    successDescription: 'Remove thirdParty config result',
  })
  .input(z.object({ thirdPartyId: ThirdPartyIdSchema }))
  .output(
    z.xor([
      z.object({
        status: StatusOKSchema.exactOptional(),
        didConfigExist: z.boolean().exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUser = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    tags: ['Multitenancy Recipe'],
    description:
      "Add user's association with the tenant.\n\nUser will be added to the tenant based on the url prefix of the request.\n\nNote: To associate a user to a tenant, the tenant must be in the same database\nand user must already exist in the app\n",
    successDescription: 'Association result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    tags: ['Multitenancy Recipe'],
    description:
      "Remove user's association with the tenant\n\nUser will be removed from the tenant based on the url prefix of the request.\n",
    successDescription: 'Disassociation result',
  })
  .input(z.object({ recipeUserId: UserIdSchema }))
  .output(z.object({ status: StatusOKSchema, wasAssociated: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeOauthClients = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/oauth/clients',
    tags: ['OAuth2Provider Recipe'],
    description: 'Get OAuth2 Client\n',
    successDescription: 'OAuth2 Client Result',
  })
  .input(z.object({ clientId: z.string() }))
  .output(
    z.xor([
      z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
      OauthErrorSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthClients = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/clients',
    tags: ['OAuth2Provider Recipe'],
    description: 'Create OAuth2 Client\n',
    successDescription: 'OAuth2 Client Result',
  })
  .input(OauthClientSchema)
  .output(
    z.xor([
      z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
      OauthErrorSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthClients = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/clients',
    tags: ['OAuth2Provider Recipe'],
    description: 'Update OAuth2 Client\n',
    successDescription: 'OAuth2 Client Result',
  })
  .input(OauthClientSchema)
  .output(
    z.xor([
      z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
      OauthErrorSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeOauthClientsList = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/oauth/clients/list',
    tags: ['OAuth2Provider Recipe'],
    description: 'List OAuth2 Clients\n',
    successDescription: 'OAuth2 Client Result',
  })
  .input(
    z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthClientsRemove = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/clients/remove',
    tags: ['OAuth2Provider Recipe'],
    description: 'Remove OAuth2 Client\n',
    successDescription: 'OAuth2 Client Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeOauthAuthRequestsConsent = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/oauth/auth/requests/consent',
    tags: ['OAuth2Provider Recipe'],
    description: 'Get OAuth2 Consent Request\n',
    successDescription: 'OAuth2 Consent Request Result',
  })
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
          .object({ property1: z.string().exactOptional(), property2: z.string().exactOptional() })
          .exactOptional(),
        sessionAccessToken: z
          .object({ property1: z.string().exactOptional(), property2: z.string().exactOptional() })
          .exactOptional(),
        sessionToken: z
          .object({ property1: z.string().exactOptional(), property2: z.string().exactOptional() })
          .exactOptional(),
      }),
      OauthErrorSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthAuthRequestsConsentAccept = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    tags: ['OAuth2Provider Recipe'],
    description: 'Accept OAuth2 Consent Request\n',
    successDescription: 'OAuth2 Consent Request Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthAuthRequestsConsentReject = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    tags: ['OAuth2Provider Recipe'],
    description: 'Reject OAuth2 Consent Request\n',
    successDescription: 'OAuth2 Consent Request Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeOauthAuthRequestsLogin = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/oauth/auth/requests/login',
    tags: ['OAuth2Provider Recipe'],
    description: 'Get OAuth2 Login Request\n',
    successDescription: 'OAuth2 Login Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthAuthRequestsLoginAccept = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    tags: ['OAuth2Provider Recipe'],
    description: 'Accept OAuth2 Login Request\n',
    successDescription: 'OAuth2 Login Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthAuthRequestsLoginReject = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    tags: ['OAuth2Provider Recipe'],
    description: 'Reject OAuth2 Login Request\n',
    successDescription: 'OAuth2 Login Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthAuthRequestsLogoutAccept = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    tags: ['OAuth2Provider Recipe'],
    description: 'Accept OAuth2 Logout Request\n',
    successDescription: 'OAuth2 Logout Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppidAppIdRecipeOauthAuthRequestsLogoutReject = os
  .route({
    method: 'PUT',
    path: '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    tags: ['OAuth2Provider Recipe'],
    description: 'Reject OAuth2 Logout Request\n',
    successDescription: 'OAuth2 Logout Result',
  })
  .input(z.object({ challenge: z.string().exactOptional() }))
  .output(z.xor([z.object({ status: StatusOKSchema.exactOptional() }), OauthErrorSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthSessionRevoke = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/session/revoke',
    tags: ['OAuth2Provider Recipe'],
    description: 'Revoke OAuth2 Session\n',
    successDescription: 'OAuth2 Session Revocation Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthTokenRevoke = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/token/revoke',
    tags: ['OAuth2Provider Recipe'],
    description: 'Revoke OAuth2 Token\n',
    successDescription: 'OAuth2 Token Revocation Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthTokensRevoke = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/tokens/revoke',
    tags: ['OAuth2Provider Recipe'],
    description: 'Revoke OAuth2 Token\n',
    successDescription: 'OAuth2 Token Revocation Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeOauthAuth = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/oauth/auth',
    tags: ['OAuth2Provider Recipe'],
    description: 'Get OAuth2 Auth\n',
    successDescription: 'OAuth2 Auth Result',
  })
  .output(
    z.xor([
      z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
      OauthErrorSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthToken = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/token',
    tags: ['OAuth2Provider Recipe'],
    description: 'Get OAuth2 Token\n',
    successDescription: 'OAuth2 Token Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppidAppIdRecipeOauthSessionsLogout = os
  .route({
    method: 'GET',
    path: '/appid-<appId>/recipe/oauth/sessions/logout',
    tags: ['OAuth2Provider Recipe'],
    description: 'Get OAuth2 Sessions Logout\n',
    successDescription: 'OAuth2 Sessions Logout Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppidAppIdRecipeOauthIntrospect = os
  .route({
    method: 'POST',
    path: '/appid-<appId>/recipe/oauth/introspect',
    tags: ['OAuth2Provider Recipe'],
    description: 'Introspect OAuth2 Token\n',
    successDescription: 'OAuth2 Token Introspection Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
