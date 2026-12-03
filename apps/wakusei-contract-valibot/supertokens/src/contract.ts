import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getAppidAppIdRecipeAccountlinkingUserPrimaryCheck: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/accountlinking/user/primary/check',
      tags: ['Account Linking Recipe'],
      description: 'Check if primary user can be created for given user id\n',
      successDescription: 'Indicates success with the status and canCreatePrimaryUser properties',
    })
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
    ),
  getAppidAppIdRecipeAccountlinkingUserLinkCheck: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/accountlinking/user/link/check',
      tags: ['Account Linking Recipe'],
      description: 'Check if accounts can be linked for given primary and recipe user id\n',
      successDescription: 'Indicates success with the status prop',
    })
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
    ),
  postAppidAppIdRecipeAccountlinkingUserPrimary: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/accountlinking/user/primary',
      tags: ['Account Linking Recipe'],
      description: 'Create a primary user for given user id\n',
      successDescription: 'Indicates success with the status and primaryUserId properties',
    })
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
    ),
  postAppidAppIdRecipeAccountlinkingUserLink: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/accountlinking/user/link',
      tags: ['Account Linking Recipe'],
      description: 'Link accounts for given primary and recipe user id\n',
      successDescription: 'Indicates success with the status and accountsAlreadyLinked properties',
    })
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
    ),
  postAppidAppIdRecipeAccountlinkingUserUnlink: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/accountlinking/user/unlink',
      tags: ['Account Linking Recipe'],
      description: 'Unlink accounts for given recipe user id\n',
      successDescription: 'Indicates success with the status and accountsUnlinked properties',
    })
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
    ),
  postAppidAppIdRecipeTotpDevice: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/totp/device',
      tags: ['Totp Recipe'],
      description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
      successDescription: 'Indicates success with the status and secret properties',
    })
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
    ),
  putAppidAppIdRecipeTotpDevice: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/totp/device',
      tags: ['Totp Recipe'],
      description: 'Update the name of a TOTP device for a user.\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  getAppidAppIdRecipeTotpDeviceList: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/totp/device/list',
      tags: ['Totp Recipe'],
      description: 'Retrieve a list of TOTP devices for a user.\n',
      successDescription: 'Retrives all TOTP devices',
    })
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
    ),
  postRecipeTotpDeviceImport: oc
    .route({
      method: 'POST',
      path: '/recipe/totp/device/import',
      tags: ['Totp Recipe'],
      description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
      successDescription: 'Indicates success with the status and secret properties',
    })
    .input(
      v.object({
        userId: UserIdSchema,
        deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
        skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
        period: v.pipe(v.number(), v.metadata({ examples: [30] })),
        secretKey: v.pipe(
          v.string(),
          v.metadata({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
      ]),
    ),
  postAppidAppIdRecipeTotpDeviceRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/totp/device/remove',
      tags: ['Totp Recipe'],
      description:
        'Remove a TOTP device for a user. If all devices are removed, TOTP is disabled for the user.\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  postAppidAppIdTenantIdRecipeTotpVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/totp/verify',
      tags: ['Totp Recipe'],
      description: 'Check if a TOTP code is valid against any of the TOTP devices for a user.\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  postAppidAppIdTenantIdRecipeTotpDeviceVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
      tags: ['Totp Recipe'],
      description:
        'Mark a TOTP device as verified if the given TOTP code is valid for that device.\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  getAppidAppIdRecipeUseridMap: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/userid/map',
      tags: ['UserIdMapping Recipe'],
      description: 'Retrieve a UserIdMapping\n',
      successDescription: 'Retrives a userId mapping',
    })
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
    ),
  postAppidAppIdRecipeUseridMap: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/userid/map',
      tags: ['UserIdMapping Recipe'],
      description: 'Create a mapping between a SuperTokens userId and an external userId.\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  postAppidAppIdRecipeUseridMapRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/userid/map/remove',
      tags: ['UserIdMapping Recipe'],
      description: 'Delete a mapping between a SuperTokens userId and an external userId.\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        force: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, didMappingExist: v.boolean() }))),
  putAppidAppIdRecipeUseridExternalUserIdInfo: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/userid/external-user-id-info',
      tags: ['UserIdMapping Recipe'],
      description: 'Update or delete externalUserIdInfo\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  postAppidAppIdTenantIdRecipeSigninupCodeCheck: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
      tags: ['Passwordless Recipe'],
      description:
        'Tries to check if the passed userInputCode+deviceId combo or the linkCode is valid\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  postAppidAppIdTenantIdRecipeSigninupCodeConsume: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
      tags: ['Passwordless Recipe'],
      description:
        'Tries to consume the passed userInputCode+deviceId combo or the linkCode to sign the user in\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  postAppidAppIdTenantIdRecipeSigninupCode: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/code',
      tags: ['Passwordless Recipe'],
      description:
        'Starts a sign in process by requesting a linkCode and a deviceId + userInputCode combination the user can use to sign in.\nPassing the optional deviceId signifies a resend code flow.\n',
      successDescription: 'Starts the passwordless login process',
    })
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
    ),
  postAppidAppIdTenantIdRecipeSigninupCodeRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
      tags: ['Passwordless Recipe'],
      description: 'Revokes a code by id\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.union([
        v.object({ codeId: CodeIdSchema }),
        v.object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
    )
    .output(v.partial(v.object({ status: StatusOKSchema }))),
  getAppidAppIdTenantIdRecipeSigninupCodes: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/codes',
      tags: ['Passwordless Recipe'],
      description: 'Lists all active passwordless codes of the user\n',
      successDescription: 'List of all active passwordless codes of the user',
    })
    .input(
      v.object({
        email: v.optional(v.string()),
        phoneNumber: v.optional(PhoneNumberSchema),
        deviceId: v.optional(DeviceIdSchema),
        preAuthSessionId: v.optional(PreAuthSessionIdSchema),
      }),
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
    ),
  postAppidAppIdTenantIdRecipeSigninupCodesRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
      tags: ['Passwordless Recipe'],
      description: 'Revokes all codes issued for the user\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.union([v.object({ email: EmailSchema }), v.object({ phoneNumber: PhoneNumberSchema })]),
    )
    .output(v.partial(v.object({ status: StatusOKSchema }))),
  getAppidAppIdTenantIdRecipeUser: oc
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
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        ),
        email: v.optional(EmailSchema),
        phoneNumber: v.optional(PhoneNumberSchema),
      }),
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
    ),
  putAppidAppIdTenantIdRecipeUser: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
      tags: ['Passwordless Recipe'],
      description:
        "Update a user's information.\nIf the email or phoneNumber is set to null the previous value will be deleted. If they are not set (i.e., undefined/missing from the request), they are left as-is.\n",
      successDescription: "update user's information",
    })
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
    ),
  postAppidAppIdTenantIdRecipeSignin: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signin',
      tags: ['EmailPassword Recipe'],
      description: 'Signin a user with email ID and password\n',
      successDescription: 'signin response',
    })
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
    ),
  postAppidAppIdTenantIdRecipeSignup: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signup',
      tags: ['EmailPassword Recipe'],
      description: 'Signup a user with email ID and password\n',
      successDescription: 'signup response',
    })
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
    ),
  getAppidAppIdTenantIdRecipeUser: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/user',
      tags: ['EmailPassword Recipe'],
      description:
        "Get a user's information\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n",
      deprecated: true,
      successDescription: "get user's information",
    })
    .input(v.object({ email: v.optional(EmailSchema), userId: v.optional(UserIdSchema) }))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
        v.partial(
          v.object({ status: v.picklist(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']) }),
        ),
      ]),
    ),
  putAppidAppIdTenantIdRecipeUser: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/user',
      tags: ['EmailPassword Recipe'],
      description: "Update a user's information\n",
      successDescription: "update user's information",
    })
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
    ),
  postAppidAppIdTenantIdRecipeUserPasswordResetToken: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
      tags: ['EmailPassword Recipe'],
      description: 'Generate a new reset password token for this user\n',
      successDescription: 'Generate a new reset password token for this user',
    })
    .input(v.object({ userId: UserIdSchema, email: EmailSchema }))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
        UnknownUserIdResponseSchema,
      ]),
    ),
  postAppidAppIdTenantIdRecipeUserPasswordReset: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/password/reset',
      tags: ['EmailPassword Recipe'],
      description: 'Reset a password using password reset token\n',
      deprecated: true,
      successDescription: 'Reset a password using password reset token',
    })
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
    ),
  postAppidAppIdTenantIdRecipeUserPasswordhashImport: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
      tags: ['EmailPassword Recipe'],
      description: 'Import a user with email ID and password hash\n',
      successDescription: 'import user response',
    })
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
    ),
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
      tags: ['EmailPassword Recipe'],
      description: 'Consume a password reset token\n',
      successDescription: 'Consume a password reset token',
    })
    .input(v.partial(v.object({ token: TokenSchema })))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema })),
        v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
      ]),
    ),
  postAppidAppIdTenantIdRecipeSigninup: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup',
      tags: ['ThirdParty Recipe'],
      description: 'Signin/up a user\n',
      successDescription: 'Signin/up a user',
    })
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
    ),
  getAppidAppIdTenantIdRecipeUser: oc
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
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        ),
        thirdPartyId: v.optional(ThirdPartyIdSchema),
        thirdPartyUserId: v.optional(ThirdPartyUserIdSchema),
      }),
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
    ),
  getAppidAppIdTenantIdRecipeUsersByEmail: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/users/by-email',
      tags: ['ThirdParty Recipe'],
      description: 'Get all users accounts associated with given email\n',
      deprecated: true,
      successDescription: 'Get all users associated with given email',
    })
    .input(
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['john.doe@example.com'] })) }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) }))),
  postAppidAppIdTenantIdRecipeUserEmailVerifyToken: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
      tags: ['EmailVerification Recipe'],
      description: 'Generate a new email verification token for this user\n',
      successDescription: 'Generate a new email verification token for this user',
    })
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
        v.partial(v.object({ status: v.literal('EMAIL_ALREADY_VERIFIED_ERROR') })),
      ]),
    ),
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
      tags: ['EmailVerification Recipe'],
      description: 'Remove all unused email verification tokens for this user\n',
      successDescription: 'OK response',
    })
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(v.partial(v.object({ status: v.literal('OK') }))),
  postAppidAppIdTenantIdRecipeUserEmailVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/email/verify',
      tags: ['EmailVerification Recipe'],
      description: 'Verify an email\n',
      successDescription: 'Verify an email',
    })
    .input(v.partial(v.object({ method: v.literal('token'), token: TokenSchema })))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema })),
        v.partial(v.object({ status: v.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR') })),
      ]),
    ),
  getAppidAppIdRecipeUserEmailVerify: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/user/email/verify',
      tags: ['EmailVerification Recipe'],
      description: 'Check if an email is verified\n',
      successDescription: 'Verify an email',
    })
    .input(
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        ),
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] }))),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, isVerified: IsVerifiedSchema }))),
  postAppidAppIdRecipeUserEmailVerifyRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/user/email/verify/remove',
      tags: ['EmailVerification Recipe'],
      description: 'Unverify an email\n',
      successDescription: 'OK response',
    })
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(v.partial(v.object({ status: v.literal('OK') }))),
  getAppidAppIdRecipeUserMetadata: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/user/metadata',
      tags: ['User Metadata Recipe'],
      description: 'Gets the stored metadata object of the user\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema }))),
  putAppidAppIdRecipeUserMetadata: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/user/metadata',
      tags: ['User Metadata Recipe'],
      description:
        'Updates the metadata object stored about the user by doing a shallow merge of the stored and the update JSONs\nand removing properties set to null on the root level of the update object. The merged object is then reserialized and stored.\n\ne.g.:\n  - stored: `{ "preferences": { "theme":"dark" }, "notifications": { "email": true }, "todos": ["example"] }`\n\n  - update: `{ "notifications": { "sms": true }, "todos": null }`\n\n  - result: `{ "preferences": { "theme":"dark" }, "notifications": { "sms": true } }`\n',
      successDescription: 'The operation was successful',
    })
    .input(v.partial(v.object({ userId: UserIdSchema, metadataUpdate: UserMetadataUpdateSchema })))
    .output(v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema }))),
  postAppidAppIdRecipeUserMetadataRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/user/metadata/remove',
      tags: ['User Metadata Recipe'],
      description: 'Removes the entire metadata JSON stored about the user.\n',
      successDescription: 'The operation was successful',
    })
    .input(v.partial(v.object({ userId: UserIdSchema })))
    .output(v.partial(v.object({ status: StatusOKSchema }))),
  putAppidAppIdTenantIdRecipeUserRole: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/user/role',
      tags: ['User Roles Recipe'],
      description: 'Creates a User Role mapping\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  postAppidAppIdTenantIdRecipeUserRoleRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/role/remove',
      tags: ['User Roles Recipe'],
      description: 'Removes a User Role mapping\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  getAppidAppIdTenantIdRecipeUserRoles: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/user/roles',
      tags: ['User Roles Recipe'],
      description: 'Retrive the roles associated with the user.\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, roles: v.array(RoleSchema) }))),
  getAppidAppIdTenantIdRecipeRoleUsers: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/role/users',
      tags: ['User Roles Recipe'],
      description: 'Retrive the users associated with the role.\n',
      successDescription: 'The operation was successful',
    })
    .input(v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, users: v.array(UserIdSchema) })),
        UnknownRoleResponseSchema,
      ]),
    ),
  putAppidAppIdRecipeRole: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/role',
      tags: ['User Roles Recipe'],
      description:
        'Creates a role with permissions, can also be used to add permissions to a role\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  getAppidAppIdRecipeRolePermissions: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/role/permissions',
      tags: ['User Roles Recipe'],
      description: 'Retrive the permissions associated with a role\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  postAppidAppIdRecipeRolePermissionsRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/role/permissions/remove',
      tags: ['User Roles Recipe'],
      description:
        'Removes permissions mapped to a role, if no permissions are passed all permissions mapped to the role are removed\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
    )
    .output(v.union([v.partial(v.object({ status: StatusOKSchema })), UnknownRoleResponseSchema])),
  getAppidAppIdRecipePermissionRoles: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/permission/roles',
      tags: ['User Roles Recipe'],
      description: 'Retrive the roles associated with the permission\n',
      successDescription: 'The operation was successful',
    })
    .input(v.object({ permission: v.pipe(v.string(), v.metadata({ examples: ['permission'] })) }))
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
        }),
      ),
    ),
  postAppidAppIdRecipeRoleRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/role/remove',
      tags: ['User Roles Recipe'],
      description: 'Deletes a role\n',
      successDescription: 'The operation was successful',
    })
    .input(v.object({ role: RoleSchema }))
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          didRoleExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
  getAppidAppIdRecipeRoles: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/roles',
      tags: ['User Roles Recipe'],
      description: 'Retrive all created roles\n',
      successDescription: 'The operation was successful',
    })
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
        }),
      ),
    ),
  postAppidAppIdTenantIdRecipeSession: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/session',
      tags: ['Session Recipe'],
      description: 'Create a new Session\n',
      successDescription: 'Create a new Session',
    })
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
    ),
  getAppidAppIdRecipeSession: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/session',
      tags: ['Session Recipe'],
      description: 'Get user and session information for a given session handle\n',
      successDescription: 'Get user and session information for a given session handle',
    })
    .input(v.object({ sessionHandle: v.optional(HandleSchema) }))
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
    ),
  postAppidAppIdTenantIdRecipeSessionRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/session/remove',
      tags: ['Session Recipe'],
      description:
        'Delete a sesion\n\nIf revoking session by `userId`, the sessions are cleared across all tenants by default.\n\nNote: If `revokeAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
      successDescription: 'Delete a session',
    })
    .input(
      v.union([
        v.partial(v.object({ sessionHandles: SessionHandlesSchema })),
        v.object({ userId: UserIdSchema, revokeAcrossAllTenants: v.optional(v.boolean()) }),
      ]),
    )
    .output(
      v.partial(v.object({ status: StatusOKSchema, sessionHandlesRevoked: SessionHandlesSchema })),
    ),
  postAppidAppIdRecipeSessionVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/session/verify',
      tags: ['Session Recipe'],
      description: 'Verify a Session\n',
      successDescription: 'Verify a session',
    })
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
    ),
  postAppidAppIdRecipeSessionRefresh: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/session/refresh',
      tags: ['Session Recipe'],
      description: 'Refresh a Session\n',
      successDescription: 'Refresh a session',
    })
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
    ),
  getAppidAppIdTenantIdRecipeSessionUser: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/session/user',
      tags: ['Session Recipe'],
      description:
        'Get session handles for a user\n\nBy default, the session handles are fetched across all tenants. Set `fetchAcrossAllTenants` to `false` to get sessionHandles for the user for a particular tenant.\n\nNote: If `fetchAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
      successDescription: 'Get user Session Handles',
    })
    .input(
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        ),
        fetchAcrossAllTenants: v.optional(v.picklist(['true', 'false'])),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, sessionHandles: SessionHandlesSchema }))),
  postAppidAppIdRecipeSessionRegenerate: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/session/regenerate',
      tags: ['Session Recipe'],
      description: 'Regenerate a session\n',
      successDescription: 'Regenerate user session',
    })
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
    ),
  getAppidAppIdRecipeSessionData: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/session/data',
      tags: ['Session Recipe'],
      description: 'Get session data\n',
      deprecated: true,
      successDescription: 'Get Session Data',
    })
    .input(v.object({ sessionHandle: v.optional(HandleSchema) }))
    .output(
      v.union([
        v.partial(
          v.object({ status: StatusOKSchema, userDataInDatabase: UserDataInDatabaseSchema }),
        ),
        UnauthorisedMessageResponseSchema,
      ]),
    ),
  putAppidAppIdRecipeSessionData: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/session/data',
      tags: ['Session Recipe'],
      description: 'Change session data\n',
      successDescription: 'Change Session Data',
    })
    .input(
      v.partial(
        v.object({ sessionHandle: HandleSchema, userDataInDatabase: UserDataInDatabaseSchema }),
      ),
    )
    .output(v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema])),
  postAppidAppIdRecipeJwt: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/jwt',
      tags: ['JWT Recipe'],
      description: 'Create a signed JWT\n',
      successDescription: 'Create a signed JWT',
    })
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
    ),
  getAppidAppIdRecipeJwtJwks: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/jwt/jwks',
      tags: ['JWT Recipe'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      deprecated: true,
      successDescription:
        'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
    })
    .output(v.partial(v.object({ status: v.literal('OK'), keys: v.array(JwkSchema) }))),
  getAppidAppIdWellKnownJwksJson: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/.well-known/jwks.json',
      tags: ['Core'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      successDescription:
        'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
    })
    .output(v.partial(v.object({ keys: v.array(JwkSchema) }))),
  getAppidAppIdTenantIdRecipeJwtData: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/jwt/data',
      tags: ['Session Recipe'],
      description: 'Get JWT data for a session\n',
      deprecated: true,
      successDescription: 'Get JWT Data',
    })
    .input(v.object({ sessionHandle: v.optional(HandleSchema) }))
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, userDataInJWT: UserDataInJWTSchema })),
        UnauthorisedMessageResponseSchema,
      ]),
    ),
  putAppidAppIdTenantIdRecipeJwtData: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/jwt/data',
      tags: ['Session Recipe'],
      description: 'Change JWT data for a session\n',
      successDescription: 'Change JWT Data for a session',
    })
    .input(v.partial(v.object({ sessionHandle: HandleSchema, userDataInJWT: UserDataInJWTSchema })))
    .output(v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema])),
  postAppidAppIdRecipeDashboardUser: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/dashboard/user',
      tags: ['Dashboard Recipe'],
      description: 'Create a dashboard user\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  putAppidAppIdRecipeDashboardUser: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/dashboard/user',
      tags: ['Dashboard Recipe'],
      description: "Update a user's email or password\n",
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  deleteAppidAppIdRecipeDashboardUser: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/recipe/dashboard/user',
      tags: ['Dashboard Recipe'],
      description: 'Delete a dashboard user with their userId or email\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(
      v.object({
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, didUserExist: v.boolean() }))),
  getAppidAppIdRecipeDashboardUsers: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/dashboard/users',
      tags: ['Dashboard Recipe'],
      description: 'Get a list of call the dashboard users\n',
      successDescription: 'get a list of dashboard users',
    })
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
    ),
  postAppidAppIdRecipeDashboardSessionVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/dashboard/session/verify',
      tags: ['Dashboard Recipe'],
      description: "Verify a Dashboard user's sessionId\n",
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  deleteAppidAppIdRecipeDashboardSession: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/recipe/dashboard/session',
      tags: ['Dashboard Recipe'],
      description: "Revoke a Dashboard user's session\n",
      successDescription: 'Indicates success with the status property',
    })
    .input(
      v.object({
        sessionId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema }))),
  postAppidAppIdRecipeDashboardSignin: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/dashboard/signin',
      tags: ['Dashboard Recipe'],
      description: 'Signin a Dashboard user\n',
      successDescription: 'Indicates success with the status property',
    })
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
    ),
  getAppidAppIdRecipeDashboardUserSessions: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/dashboard/user/sessions',
      tags: ['Dashboard Recipe'],
      description: 'Get a list of the sessions for the dashboard user\n',
      successDescription: 'get a list of sessions for dashboard user',
    })
    .input(
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        ),
      }),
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
    ),
  getAppidAppIdApiversion: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/apiversion',
      tags: ['Core'],
      description: 'Get a list of compatible CDI versions\n',
      successDescription: 'get api version',
    })
    .input(
      v.object({
        websiteDomain: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
        ),
        apiDomain: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://api.example.com'] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ versions: v.array(v.pipe(v.string(), v.metadata({ examples: [['2.13']] }))) }),
      ),
    ),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Core'],
      description: 'Get path to the loaded config file\n',
      successDescription: 'get api version',
    })
    .input(v.object({ pid: v.optional(v.pipe(v.string(), v.metadata({ examples: [21307] }))) }))
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            path: v.pipe(
              v.string(),
              v.metadata({ examples: ['/usr/lib/supertokens/config.yaml'] }),
            ),
          }),
        ),
        v.partial(v.object({ status: v.literal('NOT_ALLOWED') })),
      ]),
    ),
  getAppidAppIdTenantId: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/',
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      successDescription: 'return a simple hello message',
    })
    .output(HelloResponseSchema),
  getAppidAppIdTenantIdHello: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/hello',
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      successDescription: 'return a simple hello message',
    })
    .output(HelloResponseSchema),
  postAppidAppIdTenantIdHello: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/hello',
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      successDescription: 'return a simple hello message',
    })
    .output(HelloResponseSchema),
  putAppidAppIdTenantIdHello: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/hello',
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      successDescription: 'return a simple hello message',
    })
    .output(HelloResponseSchema),
  deleteAppidAppIdTenantIdHello: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/<tenantId>/hello',
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      successDescription: 'return a simple hello message',
    })
    .output(HelloResponseSchema),
  getAppidAppIdTelemetry: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/telemetry',
      tags: ['Core'],
      description: 'Returns the telemetryID if it exists\n',
      successDescription: 'Returns the telemetryID if it exists',
    })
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
    ),
  getAppidAppIdTenantIdUsersCount: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/users/count',
      tags: ['Core'],
      description:
        'Get number of users.\n\nAPI is tenant specific if `includeAllTenants` is false.\nElse, `tenantId` is ignored.\n',
      successDescription: 'Get number of users',
    })
    .input(
      v.object({
        includeRecipeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
        ),
        includeAllTenants: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          count: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
        }),
      ),
    ),
  getAppidAppIdUsersCountActive: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/users/count/active',
      tags: ['Core'],
      description: 'Get number of active users.\n',
      successDescription: 'Get number of active users',
    })
    .input(
      v.object({
        since: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1679875200000] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          count: v.pipe(v.number(), v.metadata({ examples: [100000] })),
        }),
      ),
    ),
  getAppidAppIdTenantIdUsers: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/users',
      tags: ['Core'],
      description: 'User Pagination\n',
      successDescription: 'User Pagination',
    })
    .input(
      v.object({
        includeRecipeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
        ),
        paginationToken: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeJoinedOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        phone: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [911234567890] }),
          ),
        ),
        recipe: v.optional(v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] }))),
        provider: v.optional(v.pipe(v.string(), v.metadata({ examples: ['google'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          users: v.array(v.partial(v.strictObject({ user: AuthRecipeUserSchema }))),
          nextPaginationToken: PaginationTokenSchema,
        }),
      ),
    ),
  postAppidAppIdUserRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/user/remove',
      tags: ['Core'],
      description: 'Delete user\n',
      successDescription:
        "Returns OK if the operation succeeded (even if the user didn't exist before the call)",
    })
    .input(
      v.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema }))),
  getAppidAppIdUserSearchTags: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/user/search/tags',
      tags: ['Core'],
      description: 'Retrieve available tags for search\n',
      successDescription: 'Returns available tags for search',
    })
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          tags: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['email', 'phone', 'provider']] })),
          ),
        }),
      ),
    ),
  getAppidAppIdEeFeatureflag: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/ee/featureflag',
      tags: ['Core'],
      description: 'Get a list of the enabled enterprise features\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  getAppidAppIdEeLicense: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/ee/license',
      tags: ['Core'],
      description: 'Retrieve license key\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  putAppidAppIdEeLicense: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/ee/license',
      tags: ['Core'],
      description: 'Set or sync license key\n',
      successDescription: 'The operation was successful',
    })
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
    ),
  deleteAppidAppIdEeLicense: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/ee/license',
      tags: ['Core'],
      description: 'Delete license key\n',
      successDescription: 'The operation was successful',
    })
    .output(v.partial(v.object({ status: StatusOKSchema }))),
  getAppidAppIdUserId: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/user/id',
      tags: ['Core'],
      description: 'Get user id from email or phone number\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
        v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
      ]),
    ),
  getAppidAppIdTenantIdUsersByAccountinfo: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/users/by-accountinfo',
      tags: ['Core'],
      description: 'Get users by email, phoneNumber or thirdParty info\n',
      successDescription: 'The operation was successful',
    })
    .input(
      v.object({
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+911234567890'] }))),
        thirdPartyId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['google'] }))),
        thirdPartyUserId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234567890'] }))),
        doUnionOfAccountInfo: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) }))),
  getAppidAppIdRequestsStats: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/requests/stats',
      tags: ['Core'],
      description:
        'Get requests stats for last 24 hours\n\n`averageRequestsPerSecond` and `peakRequestsPerSecond` would countain `1440` values corresponding to `now - 1440 minutes` until `now - 1 minute`.\n\nA value of `-1` would mean that there is no data for that minute.\n',
      successDescription: 'The operation was successful',
    })
    .output(
      v.partial(
        v.object({
          status: StatusOKSchema,
          atMinute: v.pipe(v.number(), v.metadata({ examples: [16382348] })),
          averageRequestsPerSecond: v.array(v.pipe(v.number(), v.metadata({ examples: [10.5] }))),
          peakRequestsPerSecond: v.array(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        }),
      ),
    ),
  putRecipeMultitenancyConnectionuridomain: oc
    .route({
      method: 'PUT',
      path: '/recipe/multitenancy/connectionuridomain',
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreate or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nIf creating a new connection uri domain, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n',
      deprecated: true,
      successDescription: 'Create or Update connection uri domain result',
    })
    .input(
      v.intersect([
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
        }),
        TenantInputSchema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
  putRecipeMultitenancyConnectionuridomainV2: oc
    .route({
      method: 'PUT',
      path: '/recipe/multitenancy/connectionuridomain/v2',
      tags: ['Multitenancy Recipe'],
      description:
        "Create or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the connection URI domain (public app, public tenant).\n- `[]` (empty array): No login methods will be enabled for the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the connection URI domain (public app, public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new connection uri domain, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the connection URI domain (public app, public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n",
      successDescription: 'Create or Update connection uri domain result',
    })
    .input(
      v.intersect([
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
        }),
        TenantInputV2Schema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
  postRecipeMultitenancyConnectionuridomainRemove: oc
    .route({
      method: 'POST',
      path: '/recipe/multitenancy/connectionuridomain/remove',
      tags: ['Multitenancy Recipe'],
      description:
        'Delete a connection uri domain.\n\nDeletion of base connection uri domain is not allowed.\n\nThe request must originate from base connection uri domain and public app and tenant.\n\nNote: There should be no apps or tenants (other than the public app and public tenant) belonging to the connection uri domain to be able to delete it.\n',
      successDescription: 'Remove connection uri domain result',
    })
    .input(
      v.object({
        connectionUriDomain: v.pipe(
          v.string(),
          v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
        ),
      }),
    )
    .output(v.object({ status: StatusOKSchema, didExist: v.boolean() })),
  getRecipeMultitenancyConnectionuridomainList: oc
    .route({
      method: 'GET',
      path: '/recipe/multitenancy/connectionuridomain/list',
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all connection uri domains.\n\nRequest must originate from base connection uri domain and public app and tenant.\n",
      deprecated: true,
      successDescription: 'List of connection uri domains',
    })
    .output(
      v.object({
        status: StatusOKSchema,
        connectionUriDomains: v.array(
          v.partial(
            v.object({
              connectionUriDomain: v.pipe(
                v.string(),
                v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
              ),
              apps: v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                    tenants: v.array(TenantConfigSchema),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  getRecipeMultitenancyConnectionuridomainListV2: oc
    .route({
      method: 'GET',
      path: '/recipe/multitenancy/connectionuridomain/list/v2',
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all connection uri domains.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from base connection uri domain and public app and tenant.\n',
      successDescription: 'List of connection uri domains',
    })
    .output(
      v.object({
        status: StatusOKSchema,
        connectionUriDomains: v.array(
          v.partial(
            v.object({
              connectionUriDomain: v.pipe(
                v.string(),
                v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
              ),
              apps: v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                    tenants: v.array(TenantConfigV2Schema),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  putRecipeMultitenancyApp: oc
    .route({
      method: 'PUT',
      path: '/recipe/multitenancy/app',
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreate or update an app.\n\nSuperTokens subscription license key is required.\n\nIf creating a new app, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n',
      deprecated: true,
      successDescription: 'Create or Update app result',
    })
    .input(
      v.intersect([
        v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
        TenantInputSchema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
  putRecipeMultitenancyAppV2: oc
    .route({
      method: 'PUT',
      path: '/recipe/multitenancy/app/v2',
      tags: ['Multitenancy Recipe'],
      description:
        "Create or update an app.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the app (public tenant).\n- `[]` (empty array): No login methods will be enabled for the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the app (public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new app, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the app (public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n",
      successDescription: 'Create or Update app result',
    })
    .input(
      v.intersect([
        v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
        TenantInputV2Schema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
  postRecipeMultitenancyAppRemove: oc
    .route({
      method: 'POST',
      path: '/recipe/multitenancy/app/remove',
      tags: ['Multitenancy Recipe'],
      description:
        'Delete an app.\n\nRequest must originate from public app and tenant.\n\nNote: No tenants (other than the public tenant) must belong to the app to be able to delete it.\n',
      successDescription: 'Remove app result',
    })
    .input(v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }))
    .output(v.object({ status: StatusOKSchema, didExist: v.boolean() })),
  getRecipeMultitenancyAppList: oc
    .route({
      method: 'GET',
      path: '/recipe/multitenancy/app/list',
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all apps in a connection uri domain.\n\nRequest must originate from public app and tenant.\n",
      deprecated: true,
      successDescription: 'List of apps',
    })
    .output(
      v.object({
        status: StatusOKSchema,
        apps: v.array(
          v.partial(
            v.object({
              appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
              tenants: v.array(TenantConfigSchema),
            }),
          ),
        ),
      }),
    ),
  getRecipeMultitenancyAppListV2: oc
    .route({
      method: 'GET',
      path: '/recipe/multitenancy/app/list/v2',
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all apps in a connection uri domain.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public app and tenant.\n',
      successDescription: 'List of apps',
    })
    .output(
      v.object({
        status: StatusOKSchema,
        apps: v.array(
          v.partial(
            v.object({
              appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
              tenants: v.array(TenantConfigV2Schema),
            }),
          ),
        ),
      }),
    ),
  putAppidAppIdRecipeMultitenancyTenant: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/multitenancy/tenant',
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nIf creating a new tenant, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n',
      deprecated: true,
      successDescription: 'Create or Update tenant result',
    })
    .input(v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputSchema]))
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
  putAppidAppIdRecipeMultitenancyTenantV2: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/multitenancy/tenant/v2',
      tags: ['Multitenancy Recipe'],
      description:
        "Creates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the tenant.\n- `[]` (empty array): No login methods will be enabled for the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the tenant. For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new tenant, all the login methods will be disabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the tenant must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n",
      successDescription: 'Create or Update tenant result',
    })
    .input(v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputV2Schema]))
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
  getAppidAppIdTenantIdRecipeMultitenancyTenant: oc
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
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), TenantConfigSchema]),
        v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
      ]),
    ),
  getAppidAppIdTenantIdRecipeMultitenancyTenantV2: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
      tags: ['Multitenancy Recipe'],
      description:
        'Get a tenant config of the tenant specified by the url prefix.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n',
      successDescription: 'Tenant config result',
    })
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), TenantConfigV2Schema]),
        v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
      ]),
    ),
  getAppidAppIdTenantIdRecipeDashboardTenantCoreConfig: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
      tags: ['Dashboard Recipe'],
      description:
        'Get the core config of the tenant specified by the url prefix, along with the metadata of each of the fields.\n',
      successDescription: 'Tenant core config result',
    })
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
    ),
  postAppidAppIdRecipeMultitenancyTenantRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/multitenancy/tenant/remove',
      tags: ['Multitenancy Recipe'],
      description: 'Delete a tenant.\n\nRequest must originate from public tenant.\n',
      successDescription: 'Remove tenant result',
    })
    .input(v.object({ tenantId: TenantIdSchema }))
    .output(v.object({ status: StatusOKSchema, didExist: v.boolean() })),
  getAppidAppIdRecipeMultitenancyTenantList: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/multitenancy/tenant/list',
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all tenants in an app.\n\nRequest must originate from public tenant.\n",
      deprecated: true,
      successDescription: 'List of tenants',
    })
    .output(v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigSchema) })),
  getAppidAppIdRecipeMultitenancyTenantListV2: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all tenants in an app.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public tenant.\n',
      successDescription: 'List of tenants',
    })
    .output(v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigV2Schema) })),
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
      tags: ['Multitenancy Recipe'],
      description:
        'Creates or updates ThirdParty Provider Config for a tenant.\n\nIf `skipValidation` is set to true, the config will be saved without any validation.\n\nIf the config already exists for the given `tenantId` and `thirdPartyId`, the config in the core will be completely replaced with the config provided in the request body.\n\n**Validations done by the core:**\n\n`thirdPartyId` and `name` are required\n\nCommon to all providers:\n  - `clients` list:\n    - can be undefined or empty\n    - if contains 1 element, clientType can be empty or undefined\n    - if contains more than 1 element, clientType must be defined and unique\n  - for each element in `clients`:\n    - `clientId` must not be empty\n\nBuilt-in provider\'s specific validation is invoked if the `thirdPartyId` starts with the provider\'s id\n\nApple (id: apple):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `clientSecret` must be empty or undefined\n      - `additionalConfig` should contain the following keys:\n        - `keyId` must be a non empty string\n        - `teamId` must be a non empty string\n        - `privateKey` must be a non empty string\n\nGoogle Workspaces (id: google-workspaces):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `additionalConfig` may contain the key `hd`\n        - `hd` is optional\n        - if specified, it must be either `"*"`, or a valid domain\n\nBoxy SAML (id: boxy-saml):\n  - `clients`\n    - `additionalConfig` in the each element must contain `boxyURL` and must be non-empty string\n',
      successDescription: 'Create or Update result',
    })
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
    ),
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
      tags: ['Multitenancy Recipe'],
      description: 'Delete ThirdParty Provider config for a tenant.\n',
      successDescription: 'Remove thirdParty config result',
    })
    .input(v.object({ thirdPartyId: ThirdPartyIdSchema }))
    .output(
      v.union([v.partial(v.object({ status: StatusOKSchema, didConfigExist: v.boolean() }))]),
    ),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUser: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
      tags: ['Multitenancy Recipe'],
      description:
        "Add user's association with the tenant.\n\nUser will be added to the tenant based on the url prefix of the request.\n\nNote: To associate a user to a tenant, the tenant must be in the same database\nand user must already exist in the app\n",
      successDescription: 'Association result',
    })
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
    ),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
      tags: ['Multitenancy Recipe'],
      description:
        "Remove user's association with the tenant\n\nUser will be removed from the tenant based on the url prefix of the request.\n",
      successDescription: 'Disassociation result',
    })
    .input(v.object({ recipeUserId: UserIdSchema }))
    .output(v.object({ status: StatusOKSchema, wasAssociated: v.boolean() })),
  getAppidAppIdRecipeOauthClients: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/clients',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Client\n',
      successDescription: 'OAuth2 Client Result',
    })
    .input(v.object({ clientId: v.string() }))
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    ),
  postAppidAppIdRecipeOauthClients: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/clients',
      tags: ['OAuth2Provider Recipe'],
      description: 'Create OAuth2 Client\n',
      successDescription: 'OAuth2 Client Result',
    })
    .input(OauthClientSchema)
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    ),
  putAppidAppIdRecipeOauthClients: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/clients',
      tags: ['OAuth2Provider Recipe'],
      description: 'Update OAuth2 Client\n',
      successDescription: 'OAuth2 Client Result',
    })
    .input(OauthClientSchema)
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    ),
  getAppidAppIdRecipeOauthClientsList: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/clients/list',
      tags: ['OAuth2Provider Recipe'],
      description: 'List OAuth2 Clients\n',
      successDescription: 'OAuth2 Client Result',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [250] }),
          ),
        ),
        pageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234567890'] }))),
        clientName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My App'] }))),
      }),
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
    ),
  postAppidAppIdRecipeOauthClientsRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/clients/remove',
      tags: ['OAuth2Provider Recipe'],
      description: 'Remove OAuth2 Client\n',
      successDescription: 'OAuth2 Client Result',
    })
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
    ),
  getAppidAppIdRecipeOauthAuthRequestsConsent: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/auth/requests/consent',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Consent Request\n',
      successDescription: 'OAuth2 Consent Request Result',
    })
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
    ),
  putAppidAppIdRecipeOauthAuthRequestsConsentAccept: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Consent Request\n',
      successDescription: 'OAuth2 Consent Request Result',
    })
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
    ),
  putAppidAppIdRecipeOauthAuthRequestsConsentReject: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Consent Request\n',
      successDescription: 'OAuth2 Consent Request Result',
    })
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
    ),
  getAppidAppIdRecipeOauthAuthRequestsLogin: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/auth/requests/login',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Login Request\n',
      successDescription: 'OAuth2 Login Result',
    })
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
    ),
  putAppidAppIdRecipeOauthAuthRequestsLoginAccept: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Login Request\n',
      successDescription: 'OAuth2 Login Result',
    })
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
    ),
  putAppidAppIdRecipeOauthAuthRequestsLoginReject: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Login Request\n',
      successDescription: 'OAuth2 Login Result',
    })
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
    ),
  putAppidAppIdRecipeOauthAuthRequestsLogoutAccept: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Logout Request\n',
      successDescription: 'OAuth2 Logout Result',
    })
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
    ),
  putAppidAppIdRecipeOauthAuthRequestsLogoutReject: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Logout Request\n',
      successDescription: 'OAuth2 Logout Result',
    })
    .input(v.partial(v.object({ challenge: v.string() })))
    .output(v.union([v.partial(v.object({ status: StatusOKSchema })), OauthErrorSchema])),
  postAppidAppIdRecipeOauthSessionRevoke: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/session/revoke',
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Session\n',
      successDescription: 'OAuth2 Session Revocation Result',
    })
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
    ),
  postAppidAppIdRecipeOauthTokenRevoke: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/token/revoke',
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      successDescription: 'OAuth2 Token Revocation Result',
    })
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
    ),
  postAppidAppIdRecipeOauthTokensRevoke: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/tokens/revoke',
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      successDescription: 'OAuth2 Token Revocation Result',
    })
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
    ),
  getAppidAppIdRecipeOauthAuth: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/auth',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Auth\n',
      successDescription: 'OAuth2 Auth Result',
    })
    .output(
      v.union([
        v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
        OauthErrorSchema,
      ]),
    ),
  postAppidAppIdRecipeOauthToken: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/token',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Token\n',
      successDescription: 'OAuth2 Token Result',
    })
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
    ),
  getAppidAppIdRecipeOauthSessionsLogout: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/sessions/logout',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Sessions Logout\n',
      successDescription: 'OAuth2 Sessions Logout Result',
    })
    .input(
      v.object({
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
        ),
        idTokenHint: v.optional(v.string()),
        postLogoutRedirectUri: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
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
    ),
  postAppidAppIdRecipeOauthIntrospect: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/introspect',
      tags: ['OAuth2Provider Recipe'],
      description: 'Introspect OAuth2 Token\n',
      successDescription: 'OAuth2 Token Introspection Result',
    })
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
    ),
}
