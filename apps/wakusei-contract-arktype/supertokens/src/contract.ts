import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ recipeUserId: type('string') }))
    .output(
      type(
        type(type({ 'status?': StatusOKSchema, 'wasAlreadyAPrimaryUser?': 'boolean' })).or(
          type({
            'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
            'primaryUserId?': 'string',
            'description?': 'string',
          }),
        ),
      ).or(
        type({
          'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'",
          'primaryUserId?': 'string',
          'description?': 'string',
        }),
      ),
    ),
  getAppidAppIdRecipeAccountlinkingUserLinkCheck: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/accountlinking/user/link/check',
      tags: ['Account Linking Recipe'],
      description: 'Check if accounts can be linked for given primary and recipe user id\n',
      successDescription: 'Indicates success with the status prop',
    })
    .input(type({ primaryUserId: type('string'), recipeUserId: type('string') }))
    .output(
      type(
        type(
          type(type({ 'status?': StatusOKSchema, 'accountsAlreadyLinked?': 'boolean' })).or(
            type({
              'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
              'primaryUserId?': 'string',
              'description?': 'string',
            }),
          ),
        ).or(
          type({
            'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
            'primaryUserId?': 'string',
            'description?': 'string',
          }),
        ),
      ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" })),
    ),
  postAppidAppIdRecipeAccountlinkingUserPrimary: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/accountlinking/user/primary',
      tags: ['Account Linking Recipe'],
      description: 'Create a primary user for given user id\n',
      successDescription: 'Indicates success with the status and primaryUserId properties',
    })
    .input(type({ recipeUserId: 'string' }))
    .output(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'wasAlreadyAPrimaryUser?': 'boolean',
            'user?': AuthRecipeUserSchema,
          }),
        ).or(
          type({
            'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
            'primaryUserId?': 'string',
            'description?': 'string',
          }),
        ),
      ).or(
        type({
          'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'",
          'primaryUserId?': 'string',
          'description?': 'string',
        }),
      ),
    ),
  postAppidAppIdRecipeAccountlinkingUserLink: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/accountlinking/user/link',
      tags: ['Account Linking Recipe'],
      description: 'Link accounts for given primary and recipe user id\n',
      successDescription: 'Indicates success with the status and accountsAlreadyLinked properties',
    })
    .input(type({ primaryUserId: 'string', recipeUserId: 'string' }))
    .output(
      type(
        type(
          type(
            type({
              'status?': StatusOKSchema,
              'accountsAlreadyLinked?': 'boolean',
              'user?': AuthRecipeUserSchema,
            }),
          ).or(
            type({
              'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
              'primaryUserId?': 'string',
              'description?': 'string',
            }),
          ),
        ).or(
          type({
            'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
            'primaryUserId?': 'string',
            'user?': AuthRecipeUserSchema,
            'description?': 'string',
          }),
        ),
      ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" })),
    ),
  postAppidAppIdRecipeAccountlinkingUserUnlink: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/accountlinking/user/unlink',
      tags: ['Account Linking Recipe'],
      description: 'Unlink accounts for given recipe user id\n',
      successDescription: 'Indicates success with the status and accountsUnlinked properties',
    })
    .input(type({ recipeUserId: 'string' }))
    .output(
      type({
        'status?': StatusOKSchema,
        'wasRecipeUserDeleted?': 'boolean',
        'wasLinked?': 'boolean',
      }),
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
      type({ userId: UserIdSchema, 'deviceName?': 'string', skew: 'number', period: 'number' }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'secret?': 'string', 'deviceName?': 'string' })).or(
        type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }),
      ),
    ),
  putAppidAppIdRecipeTotpDevice: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/totp/device',
      tags: ['Totp Recipe'],
      description: 'Update the name of a TOTP device for a user.\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ userId: UserIdSchema, existingDeviceName: 'string', newDeviceName: 'string' }))
    .output(
      type(
        type(type({ 'status?': StatusOKSchema })).or(type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" })),
      ).or(type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" })),
    ),
  getAppidAppIdRecipeTotpDeviceList: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/totp/device/list',
      tags: ['Totp Recipe'],
      description: 'Retrieve a list of TOTP devices for a user.\n',
      successDescription: 'Retrives all TOTP devices',
    })
    .input(type({ userId: type('string') }))
    .output(
      type({
        status: StatusOKSchema,
        'devices?': type(
          type({
            'name?': 'string',
            'period?': 'number',
            'skew?': 'number',
            'verified?': 'boolean',
          }),
        ).array(),
      }),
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
      type({
        userId: UserIdSchema,
        'deviceName?': 'string',
        skew: 'number',
        period: 'number',
        secretKey: 'string',
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'deviceName?': 'string' })).or(
        type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }),
      ),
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
    .input(type({ userId: UserIdSchema, deviceName: 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'didDeviceExist?': 'boolean' })),
  postAppidAppIdTenantIdRecipeTotpVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/totp/verify',
      tags: ['Totp Recipe'],
      description: 'Check if a TOTP code is valid against any of the TOTP devices for a user.\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ userId: UserIdSchema, totp: 'string', allowUnverifiedDevices: 'boolean' }))
    .output(
      type(
        type(
          type(type({ 'status?': StatusOKSchema })).or(
            type({
              'status?': "'INVALID_TOTP_ERROR'",
              'currentNumberOfFailedAttempts?': 'number',
              'maxNumberOfFailedAttempts?': 'number',
            }),
          ),
        ).or(type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" })),
      ).or(
        type({
          'status?': "'LIMIT_REACHED_ERROR'",
          'retryAfterMs?': 'number',
          'currentNumberOfFailedAttempts?': 'number',
          'maxNumberOfFailedAttempts?': 'number',
        }),
      ),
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
    .input(type({ userId: UserIdSchema, deviceName: 'string', totp: 'string' }))
    .output(
      type(
        type(
          type(type({ 'status?': StatusOKSchema, 'wasAlreadyVerified?': 'boolean' })).or(
            type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" }),
          ),
        ).or(
          type({
            'status?': "'INVALID_TOTP_ERROR'",
            'currentNumberOfFailedAttempts?': 'number',
            'maxNumberOfFailedAttempts?': 'number',
          }),
        ),
      ).or(
        type({
          'status?': "'LIMIT_REACHED_ERROR'",
          'retryAfterMs?': 'number',
          'currentNumberOfFailedAttempts?': 'number',
          'maxNumberOfFailedAttempts?': 'number',
        }),
      ),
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
      type({ userId: type('string'), 'userIdType?': type("'SUPERTOKENS' | 'EXTERNAL' | 'ANY'") }),
    )
    .output(
      type(
        type({
          status: StatusOKSchema,
          superTokensUserId: UserIdSchema,
          externalUserId: 'string',
          'externalUserIdInfo?': 'string',
        }),
      ).or(type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" })),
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
      type({
        superTokensUserId: UserIdSchema,
        externalUserId: 'string',
        'externalUserIdInfo?': 'string',
        'force?': 'boolean',
      }),
    )
    .output(
      type(
        type(type({ 'status?': StatusOKSchema })).or(
          type({ 'status?': "'UNKNOWN_SUPERTOKENS_USER_ID_ERROR'" }),
        ),
      ).or(
        type({
          'status?': "'USER_ID_MAPPING_ALREADY_EXISTS_ERROR'",
          'doesSuperTokensUserIdExist?': 'boolean',
          'doesExternalUserIdExist?': 'boolean',
        }),
      ),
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
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        'force?': 'boolean',
      }),
    )
    .output(type({ 'status?': StatusOKSchema, 'didMappingExist?': 'boolean' })),
  putAppidAppIdRecipeUseridExternalUserIdInfo: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/userid/external-user-id-info',
      tags: ['UserIdMapping Recipe'],
      description: 'Update or delete externalUserIdInfo\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        externalUserIdInfo: 'string | null',
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema })).or(type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" })),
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
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ),
    )
    .output(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'consumedDevice?': type({
              preAuthSessionId: PreAuthSessionIdSchema,
              failedCodeInputAttemptCount: 'number',
              'email?': EmailSchema,
              'phoneNumber?': PhoneNumberSchema,
            }),
          }),
        ).or(
          type({
            'status?': "'INCORRECT_USER_INPUT_CODE_ERROR' | 'EXPIRED_USER_INPUT_CODE_ERROR'",
            'failedCodeInputAttemptCount?': 'number',
            'maximumCodeInputAttempts?': 'number',
          }),
        ),
      ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" })),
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
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ),
    )
    .output(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'createdNewUser?': 'boolean',
            'user?': AuthRecipeUserSchema,
            'recipeUserId?': UserIdSchema,
            'consumedDevice?': type({
              preAuthSessionId: PreAuthSessionIdSchema,
              failedCodeInputAttemptCount: 'number',
              'email?': EmailSchema,
              'phoneNumber?': PhoneNumberSchema,
            }),
          }),
        ).or(
          type({
            'status?': "'INCORRECT_USER_INPUT_CODE_ERROR' | 'EXPIRED_USER_INPUT_CODE_ERROR'",
            'failedCodeInputAttemptCount?': 'number',
            'maximumCodeInputAttempts?': 'number',
          }),
        ),
      ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" })),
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
      type(
        type(type({ email: EmailSchema, 'userInputCode?': UserInputCodeSchema })).or(
          type({ phoneNumber: PhoneNumberSchema, 'userInputCode?': UserInputCodeSchema }),
        ),
      ).or(type({ deviceId: DeviceIdSchema, 'userInputCode?': UserInputCodeSchema })),
    )
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'preAuthSessionId?': PreAuthSessionIdSchema,
          'codeId?': CodeIdSchema,
          'deviceId?': DeviceIdSchema,
          'userInputCode?': UserInputCodeSchema,
          'linkCode?': LinkCodeSchema,
          'timeCreated?': TimeCreatedSchema,
          'codeLifetime?': CodeLifetimeSchema,
        }),
      ).or(type({ 'status?': "'RESTART_FLOW_ERROR' | 'USER_INPUT_CODE_ALREADY_USED_ERROR'" })),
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
      type(type({ codeId: CodeIdSchema })).or(type({ preAuthSessionId: PreAuthSessionIdSchema })),
    )
    .output(type({ 'status?': StatusOKSchema })),
  getAppidAppIdTenantIdRecipeSigninupCodes: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/codes',
      tags: ['Passwordless Recipe'],
      description: 'Lists all active passwordless codes of the user\n',
      successDescription: 'List of all active passwordless codes of the user',
    })
    .input(
      type({
        'email?': type('string'),
        'phoneNumber?': PhoneNumberSchema,
        'deviceId?': DeviceIdSchema,
        'preAuthSessionId?': PreAuthSessionIdSchema,
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'devices?': type(
          type({
            'preAuthSessionId?': PreAuthSessionIdSchema,
            'failedCodeInputAttemptCount?': 'number',
            'email?': EmailSchema,
            'phoneNumber?': PhoneNumberSchema,
            'codes?': type(
              type({
                'codeId?': CodeIdSchema,
                'timeCreated?': TimeCreatedSchema,
                'codeLifetime?': CodeLifetimeSchema,
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  postAppidAppIdTenantIdRecipeSigninupCodesRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
      tags: ['Passwordless Recipe'],
      description: 'Revokes all codes issued for the user\n',
      successDescription: 'The operation was successful',
    })
    .input(type(type({ email: EmailSchema })).or(type({ phoneNumber: PhoneNumberSchema })))
    .output(type({ 'status?': StatusOKSchema })),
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
      type({ 'userId?': type('string'), 'email?': EmailSchema, 'phoneNumber?': PhoneNumberSchema }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({
          'status?':
            "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR' | 'UNKNOWN_PHONE_NUMBER_ERROR'",
        }),
      ),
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
      type({
        'recipeUserId?': UserIdSchema,
        'email?': type(EmailSchema).or('null'),
        'phoneNumber?': type(PhoneNumberSchema).or('null'),
        userId: 'unknown',
      }),
    )
    .output(
      type(
        type({
          'status?':
            "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR'",
        }),
      ).or(
        type({
          'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR' | 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'",
          'reason?': 'string',
        }),
      ),
    ),
  postAppidAppIdTenantIdRecipeSignin: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signin',
      tags: ['EmailPassword Recipe'],
      description: 'Signin a user with email ID and password\n',
      successDescription: 'signin response',
    })
    .input(type({ 'email?': EmailSchema, 'password?': PasswordSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
        }),
      ).or(WrongCredentialsResponseSchema),
    ),
  postAppidAppIdTenantIdRecipeSignup: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/signup',
      tags: ['EmailPassword Recipe'],
      description: 'Signup a user with email ID and password\n',
      successDescription: 'signup response',
    })
    .input(type({ 'email?': EmailSchema, 'password?': PasswordSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
        }),
      ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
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
    .input(type({ 'email?': EmailSchema, 'userId?': UserIdSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR'" }),
      ),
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
      type({ 'recipeUserId?': UserIdSchema, 'email?': EmailSchema, 'password?': PasswordSchema }),
    )
    .output(
      type(type({ 'status?': "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR'" })).or(
        type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' }),
      ),
    ),
  postAppidAppIdTenantIdRecipeUserPasswordResetToken: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
      tags: ['EmailPassword Recipe'],
      description: 'Generate a new reset password token for this user\n',
      successDescription: 'Generate a new reset password token for this user',
    })
    .input(type({ userId: UserIdSchema, email: EmailSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
        UnknownUserIdResponseSchema,
      ),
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
    .input(type({ 'method?': "'token'", 'token?': TokenSchema, 'newPassword?': 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema })).or(
        type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }),
      ),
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
      type({
        'email?': EmailSchema,
        'passwordHash?': 'string',
        'hashingAlgorithm?': "'argon2' | 'bcrypt' | 'firebase_scrypt'",
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'user?': AuthRecipeUserSchema,
        'didUserAlreadyExist?': 'boolean',
      }),
    ),
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
      tags: ['EmailPassword Recipe'],
      description: 'Consume a password reset token\n',
      successDescription: 'Consume a password reset token',
    })
    .input(type({ 'token?': TokenSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema, 'email?': EmailSchema })).or(
        type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }),
      ),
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
      type({
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
        'email?': ThirdPartyEmailSchema,
      }),
    )
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'createdNewUser?': 'boolean',
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
        }),
      ).or(type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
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
      type({
        'userId?': type('string'),
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_THIRD_PARTY_USER_ERROR'" }),
      ),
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
    .input(type({ email: type('string') }))
    .output(type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() })),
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
      type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
        type({ 'status?': "'EMAIL_ALREADY_VERIFIED_ERROR'" }),
      ),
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
    .output(type({ 'status?': "'OK'" })),
  postAppidAppIdTenantIdRecipeUserEmailVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/email/verify',
      tags: ['EmailVerification Recipe'],
      description: 'Verify an email\n',
      successDescription: 'Verify an email',
    })
    .input(type({ 'method?': "'token'", 'token?': TokenSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema, 'email?': EmailSchema })).or(
        type({ 'status?': "'EMAIL_VERIFICATION_INVALID_TOKEN_ERROR'" }),
      ),
    ),
  getAppidAppIdRecipeUserEmailVerify: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/user/email/verify',
      tags: ['EmailVerification Recipe'],
      description: 'Check if an email is verified\n',
      successDescription: 'Verify an email',
    })
    .input(type({ 'userId?': type('string'), 'email?': type('string') }))
    .output(type({ 'status?': StatusOKSchema, 'isVerified?': IsVerifiedSchema })),
  postAppidAppIdRecipeUserEmailVerifyRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/user/email/verify/remove',
      tags: ['EmailVerification Recipe'],
      description: 'Unverify an email\n',
      successDescription: 'OK response',
    })
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(type({ 'status?': "'OK'" })),
  getAppidAppIdRecipeUserMetadata: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/user/metadata',
      tags: ['User Metadata Recipe'],
      description: 'Gets the stored metadata object of the user\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ userId: type('string') }))
    .output(type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema })),
  putAppidAppIdRecipeUserMetadata: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/user/metadata',
      tags: ['User Metadata Recipe'],
      description:
        'Updates the metadata object stored about the user by doing a shallow merge of the stored and the update JSONs\nand removing properties set to null on the root level of the update object. The merged object is then reserialized and stored.\n\ne.g.:\n  - stored: `{ "preferences": { "theme":"dark" }, "notifications": { "email": true }, "todos": ["example"] }`\n\n  - update: `{ "notifications": { "sms": true }, "todos": null }`\n\n  - result: `{ "preferences": { "theme":"dark" }, "notifications": { "sms": true } }`\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ 'userId?': UserIdSchema, 'metadataUpdate?': UserMetadataUpdateSchema }))
    .output(type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema })),
  postAppidAppIdRecipeUserMetadataRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/user/metadata/remove',
      tags: ['User Metadata Recipe'],
      description: 'Removes the entire metadata JSON stored about the user.\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ 'userId?': UserIdSchema }))
    .output(type({ 'status?': StatusOKSchema })),
  putAppidAppIdTenantIdRecipeUserRole: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/user/role',
      tags: ['User Roles Recipe'],
      description: 'Creates a User Role mapping\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'didUserAlreadyHaveRole?': 'boolean' })).or(
        UnknownRoleResponseSchema,
      ),
    ),
  postAppidAppIdTenantIdRecipeUserRoleRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/user/role/remove',
      tags: ['User Roles Recipe'],
      description: 'Removes a User Role mapping\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'didUserHaveRole?': 'boolean' })).or(
        UnknownRoleResponseSchema,
      ),
    ),
  getAppidAppIdTenantIdRecipeUserRoles: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/user/roles',
      tags: ['User Roles Recipe'],
      description: 'Retrive the roles associated with the user.\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ userId: type('string') }))
    .output(type({ 'status?': StatusOKSchema, 'roles?': type(RoleSchema).array() })),
  getAppidAppIdTenantIdRecipeRoleUsers: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/role/users',
      tags: ['User Roles Recipe'],
      description: 'Retrive the users associated with the role.\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ role: type('string') }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'users?': type(UserIdSchema).array() })).or(
        UnknownRoleResponseSchema,
      ),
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
    .input(type({ role: RoleSchema, 'permissions?': 'string[]' }))
    .output(type({ 'status?': StatusOKSchema, 'createdNewRole?': 'boolean' })),
  getAppidAppIdRecipeRolePermissions: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/role/permissions',
      tags: ['User Roles Recipe'],
      description: 'Retrive the permissions associated with a role\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ role: type('string') }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'permissions?': 'string[]' })).or(
        UnknownRoleResponseSchema,
      ),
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
    .input(type({ role: RoleSchema, 'permissions?': 'string[]' }))
    .output(type(type({ 'status?': StatusOKSchema })).or(UnknownRoleResponseSchema)),
  getAppidAppIdRecipePermissionRoles: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/permission/roles',
      tags: ['User Roles Recipe'],
      description: 'Retrive the roles associated with the permission\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ permission: type('string') }))
    .output(type({ 'status?': StatusOKSchema, 'roles?': 'string[]' })),
  postAppidAppIdRecipeRoleRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/role/remove',
      tags: ['User Roles Recipe'],
      description: 'Deletes a role\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ role: RoleSchema }))
    .output(type({ 'status?': StatusOKSchema, 'didRoleExist?': 'boolean' })),
  getAppidAppIdRecipeRoles: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/roles',
      tags: ['User Roles Recipe'],
      description: 'Retrive all created roles\n',
      successDescription: 'The operation was successful',
    })
    .output(type({ 'status?': StatusOKSchema, 'roles?': 'string[]' })),
  postAppidAppIdTenantIdRecipeSession: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/session',
      tags: ['Session Recipe'],
      description: 'Create a new Session\n',
      successDescription: 'Create a new Session',
    })
    .input(
      type({
        'userId?': UserIdSchema,
        'userDataInJWT?': UserDataInJWTSchema,
        'userDataInDatabase?': UserDataInDatabaseSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'useDynamicSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'session?': SessionSchema,
        'accessToken?': CookieInfoSchema,
        'refreshToken?': CookieInfoSchema,
        'antiCsrfToken?': TokenSchema,
      }),
    ),
  getAppidAppIdRecipeSession: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/session',
      tags: ['Session Recipe'],
      description: 'Get user and session information for a given session handle\n',
      successDescription: 'Get user and session information for a given session handle',
    })
    .input(type({ 'sessionHandle?': HandleSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'userDataInDatabase?': UserDataInDatabaseSchema,
          'userDataInJWT?': UserDataInJWTSchema,
          'userId?': UserIdSchema,
          'expiry?': ExpirySchema,
          'timeCreated?': TimeCreatedSchema,
          'sessionHandle?': HandleSchema,
          'tenantId?': TenantIdSchema,
        }),
      ).or(UnauthorisedMessageResponseSchema),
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
      type(type({ 'sessionHandles?': SessionHandlesSchema })).or(
        type({ userId: UserIdSchema, 'revokeAcrossAllTenants?': 'boolean' }),
      ),
    )
    .output(type({ 'status?': StatusOKSchema, 'sessionHandlesRevoked?': SessionHandlesSchema })),
  postAppidAppIdRecipeSessionVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/session/verify',
      tags: ['Session Recipe'],
      description: 'Verify a Session\n',
      successDescription: 'Verify a session',
    })
    .input(
      type({
        'accessToken?': TokenSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'doAntiCsrfCheck?': 'boolean',
        'checkDatabase?': type('boolean').describe(
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
        ),
        'antiCsrfToken?': TokenSchema,
      }),
    )
    .output(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'session?': SessionSchema,
            'accessToken?': CookieInfoSchema,
          }),
        ).or(UnauthorisedMessageResponseSchema),
      ).or(type({ 'status?': TryRefreshTokenResponseSchema, 'message?': MessageSchema })),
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
      type({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        'antiCsrfToken?': TokenSchema,
        useDynamicSigningKey: 'boolean',
      }),
    )
    .output(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'session?': SessionSchema,
            'accessToken?': CookieInfoSchema,
            'refreshToken?': CookieInfoSchema,
            'antiCsrfToken?': TokenSchema,
          }),
        ).or(
          type({
            'status?': TokenTheftResponseSchema,
            'session?': type({ 'handle?': HandleSchema, 'userId?': UserIdSchema }),
          }),
        ),
      ).or(UnauthorisedMessageResponseSchema),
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
    .input(type({ 'userId?': type('string'), 'fetchAcrossAllTenants?': type("'true' | 'false'") }))
    .output(type({ 'status?': StatusOKSchema, 'sessionHandles?': SessionHandlesSchema })),
  postAppidAppIdRecipeSessionRegenerate: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/session/regenerate',
      tags: ['Session Recipe'],
      description: 'Regenerate a session\n',
      successDescription: 'Regenerate user session',
    })
    .input(type({ 'accessToken?': TokenSchema, 'userDataInJWT?': UserDataInJWTSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'session?': SessionSchema,
          'accessToken?': CookieInfoSchema,
        }),
      ).or(UnauthorisedMessageResponseSchema),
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
    .input(type({ 'sessionHandle?': HandleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userDataInDatabase?': UserDataInDatabaseSchema })).or(
        UnauthorisedMessageResponseSchema,
      ),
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
      type({ 'sessionHandle?': HandleSchema, 'userDataInDatabase?': UserDataInDatabaseSchema }),
    )
    .output(type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema)),
  postAppidAppIdRecipeJwt: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/jwt',
      tags: ['JWT Recipe'],
      description: 'Create a signed JWT\n',
      successDescription: 'Create a signed JWT',
    })
    .input(
      type({
        'payload?': CreateJWTPayloadSchema,
        'algorithm?': CreateJWTAlgorithmSchema,
        'jwksDomain?': JwksDomainSchema,
        'validity?': JwtValiditySchema,
        'useStaticSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'jwt?': 'string' })).or(
        type({ 'status?': "'UNSUPPORTED_ALGORITHM_ERROR'" }),
      ),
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
    .output(type({ 'status?': "'OK'", 'keys?': type(JwkSchema).array() })),
  getAppidAppIdWellKnownJwksJson: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/.well-known/jwks.json',
      tags: ['Core'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      successDescription:
        'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
    })
    .output(type({ 'keys?': type(JwkSchema).array() })),
  getAppidAppIdTenantIdRecipeJwtData: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/recipe/jwt/data',
      tags: ['Session Recipe'],
      description: 'Get JWT data for a session\n',
      deprecated: true,
      successDescription: 'Get JWT Data',
    })
    .input(type({ 'sessionHandle?': HandleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userDataInJWT?': UserDataInJWTSchema })).or(
        UnauthorisedMessageResponseSchema,
      ),
    ),
  putAppidAppIdTenantIdRecipeJwtData: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/jwt/data',
      tags: ['Session Recipe'],
      description: 'Change JWT data for a session\n',
      successDescription: 'Change JWT Data for a session',
    })
    .input(type({ 'sessionHandle?': HandleSchema, 'userDataInJWT?': UserDataInJWTSchema }))
    .output(type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema)),
  postAppidAppIdRecipeDashboardUser: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/dashboard/user',
      tags: ['Dashboard Recipe'],
      description: 'Create a dashboard user\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ 'email?': 'string', 'password?': 'string' }))
    .output(
      type(
        type(
          type(
            type({
              'status?': "'OK'",
              'user?': type({ 'userId?': 'string', 'email?': 'string', 'timeCreated?': 'number' }),
            }),
          ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
        ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
      ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" })),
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
      type(type({ 'email?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' })).or(
        type({ 'userId?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' }),
      ),
    )
    .output(
      type(
        type(
          type(
            type(
              type({
                'status?': "'OK'",
                'user?': type({
                  'userId?': 'string',
                  'email?': 'string',
                  'timeCreated?': 'number',
                }),
              }),
            ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
          ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
        ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" })),
      ).or(type({ 'status?': "'UNKNOWN_USER_ERROR'" })),
    ),
  deleteAppidAppIdRecipeDashboardUser: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/recipe/dashboard/user',
      tags: ['Dashboard Recipe'],
      description: 'Delete a dashboard user with their userId or email\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ 'email?': type('string'), 'userId?': type('string') }))
    .output(type({ 'status?': StatusOKSchema, 'didUserExist?': 'boolean' })),
  getAppidAppIdRecipeDashboardUsers: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/dashboard/users',
      tags: ['Dashboard Recipe'],
      description: 'Get a list of call the dashboard users\n',
      successDescription: 'get a list of dashboard users',
    })
    .output(
      type({
        'status?': "'OK'",
        'users?': type(
          type({
            'email?': 'string',
            'userId?': 'string',
            'timeCreated?': 'number',
            'isSuspended?': 'boolean',
          }),
        ).array(),
      }),
    ),
  postAppidAppIdRecipeDashboardSessionVerify: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/dashboard/session/verify',
      tags: ['Dashboard Recipe'],
      description: "Verify a Dashboard user's sessionId\n",
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ 'sessionId?': 'string' }))
    .output(
      type(
        type(type({ 'status?': "'OK'", 'email?': 'string' })).or(
          type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
        ),
      ).or(type({ 'status?': "'INVAlID_SESSION_ERROR'" })),
    ),
  deleteAppidAppIdRecipeDashboardSession: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/recipe/dashboard/session',
      tags: ['Dashboard Recipe'],
      description: "Revoke a Dashboard user's session\n",
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ 'sessionId?': type('string') }))
    .output(type({ 'status?': StatusOKSchema })),
  postAppidAppIdRecipeDashboardSignin: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/dashboard/signin',
      tags: ['Dashboard Recipe'],
      description: 'Signin a Dashboard user\n',
      successDescription: 'Indicates success with the status property',
    })
    .input(type({ 'email?': 'string', 'password?': 'string' }))
    .output(
      type(
        type(type({ 'status?': "'OK'", 'sessionId?': 'string' })).or(
          type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
        ),
      ).or(type({ 'status?': "'INVAlID_CREDENTIALS_ERROR'" })),
    ),
  getAppidAppIdRecipeDashboardUserSessions: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/dashboard/user/sessions',
      tags: ['Dashboard Recipe'],
      description: 'Get a list of the sessions for the dashboard user\n',
      successDescription: 'get a list of sessions for dashboard user',
    })
    .input(type({ 'userId?': type('string') }))
    .output(
      type({
        'sessions?': type(
          type({
            'userId?': UserIdSchema,
            'sessionId?': 'string',
            'timeCreated?': 'number',
            'expiry?': 'number',
          }),
        ).array(),
      }),
    ),
  getAppidAppIdApiversion: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/apiversion',
      tags: ['Core'],
      description: 'Get a list of compatible CDI versions\n',
      successDescription: 'get api version',
    })
    .input(type({ 'websiteDomain?': type('string'), 'apiDomain?': type('string') }))
    .output(type({ 'versions?': 'string[]' })),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Core'],
      description: 'Get path to the loaded config file\n',
      successDescription: 'get api version',
    })
    .input(type({ 'pid?': type('string') }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'path?': 'string' })).or(
        type({ 'status?': "'NOT_ALLOWED'" }),
      ),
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
      type(type({ 'exists?': 'true', 'telemetryId?': 'string' })).or(
        type({ 'exists?': 'boolean' }),
      ),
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
      type({
        'includeRecipeIds?': type('string'),
        'includeAllTenants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'status?': StatusOKSchema, 'count?': 'number' })),
  getAppidAppIdUsersCountActive: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/users/count/active',
      tags: ['Core'],
      description: 'Get number of active users.\n',
      successDescription: 'Get number of active users',
    })
    .input(
      type({
        since: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'status?': StatusOKSchema, 'count?': 'number' })),
  getAppidAppIdTenantIdUsers: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/<tenantId>/users',
      tags: ['Core'],
      description: 'User Pagination\n',
      successDescription: 'User Pagination',
    })
    .input(
      type({
        'includeRecipeIds?': type('string'),
        'paginationToken?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeJoinedOrder?': type("'ASC' | 'DESC'"),
        'email?': type('string'),
        'phone?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recipe?': type('string'),
        'provider?': type('string'),
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'users?': type(type({ 'user?': AuthRecipeUserSchema, '+': 'reject' })).array(),
        'nextPaginationToken?': PaginationTokenSchema,
      }),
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
    .input(type({ userId: UserIdSchema, 'removeAllLinkedAccounts?': 'boolean' }))
    .output(type({ 'status?': StatusOKSchema })),
  getAppidAppIdUserSearchTags: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/user/search/tags',
      tags: ['Core'],
      description: 'Retrieve available tags for search\n',
      successDescription: 'Returns available tags for search',
    })
    .output(type({ 'status?': StatusOKSchema, 'tags?': 'string[]' })),
  getAppidAppIdEeFeatureflag: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/ee/featureflag',
      tags: ['Core'],
      description: 'Get a list of the enabled enterprise features\n',
      successDescription: 'The operation was successful',
    })
    .output(type({ 'status?': StatusOKSchema, 'features?': 'string[]', 'usageStats?': type({}) })),
  getAppidAppIdEeLicense: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/ee/license',
      tags: ['Core'],
      description: 'Retrieve license key\n',
      successDescription: 'The operation was successful',
    })
    .output(
      type(type({ 'status?': StatusOKSchema, 'licenseKey?': 'string' })).or(
        type({ 'status?': "'NO_LICENSE_KEY_FOUND_ERROR'" }),
      ),
    ),
  putAppidAppIdEeLicense: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/ee/license',
      tags: ['Core'],
      description: 'Set or sync license key\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ 'licenseKey?': 'string' }))
    .output(
      type(
        type(type({ 'status?': StatusOKSchema })).or(
          type({ 'status?': "'MISSING_EE_FOLDER_ERROR'" }),
        ),
      ).or(type({ 'status?': "'INVALID_LICENSE_KEY_ERROR'" })),
    ),
  deleteAppidAppIdEeLicense: oc
    .route({
      method: 'DELETE',
      path: '/appid-<appId>/ee/license',
      tags: ['Core'],
      description: 'Delete license key\n',
      successDescription: 'The operation was successful',
    })
    .output(type({ 'status?': StatusOKSchema })),
  getAppidAppIdUserId: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/user/id',
      tags: ['Core'],
      description: 'Get user id from email or phone number\n',
      successDescription: 'The operation was successful',
    })
    .input(type({ 'userId?': type('string') }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" }),
      ),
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
      type({
        'email?': type('string'),
        'phoneNumber?': type('string'),
        'thirdPartyId?': type('string'),
        'thirdPartyUserId?': type('string'),
        doUnionOfAccountInfo: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() })),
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
      type({
        'status?': StatusOKSchema,
        'atMinute?': 'number',
        'averageRequestsPerSecond?': 'number[]',
        'peakRequestsPerSecond?': 'number[]',
      }),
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
    .input(type(type({ connectionUriDomain: 'string' })).and(TenantInputSchema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' })),
  putRecipeMultitenancyConnectionuridomainV2: oc
    .route({
      method: 'PUT',
      path: '/recipe/multitenancy/connectionuridomain/v2',
      tags: ['Multitenancy Recipe'],
      description:
        "Create or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the connection URI domain (public app, public tenant).\n- `[]` (empty array): No login methods will be enabled for the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the connection URI domain (public app, public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new connection uri domain, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the connection URI domain (public app, public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n",
      successDescription: 'Create or Update connection uri domain result',
    })
    .input(type(type({ connectionUriDomain: 'string' })).and(TenantInputV2Schema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' })),
  postRecipeMultitenancyConnectionuridomainRemove: oc
    .route({
      method: 'POST',
      path: '/recipe/multitenancy/connectionuridomain/remove',
      tags: ['Multitenancy Recipe'],
      description:
        'Delete a connection uri domain.\n\nDeletion of base connection uri domain is not allowed.\n\nThe request must originate from base connection uri domain and public app and tenant.\n\nNote: There should be no apps or tenants (other than the public app and public tenant) belonging to the connection uri domain to be able to delete it.\n',
      successDescription: 'Remove connection uri domain result',
    })
    .input(type({ connectionUriDomain: 'string' }))
    .output(type({ status: StatusOKSchema, didExist: 'boolean' })),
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
      type({
        status: StatusOKSchema,
        connectionUriDomains: type(
          type({
            'connectionUriDomain?': 'string',
            'apps?': type(
              type({ 'appId?': 'string', 'tenants?': type(TenantConfigSchema).array() }),
            ).array(),
          }),
        ).array(),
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
      type({
        status: StatusOKSchema,
        connectionUriDomains: type(
          type({
            'connectionUriDomain?': 'string',
            'apps?': type(
              type({ 'appId?': 'string', 'tenants?': type(TenantConfigV2Schema).array() }),
            ).array(),
          }),
        ).array(),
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
    .input(type(type({ appId: 'string' })).and(TenantInputSchema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' })),
  putRecipeMultitenancyAppV2: oc
    .route({
      method: 'PUT',
      path: '/recipe/multitenancy/app/v2',
      tags: ['Multitenancy Recipe'],
      description:
        "Create or update an app.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the app (public tenant).\n- `[]` (empty array): No login methods will be enabled for the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the app (public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new app, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the app (public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n",
      successDescription: 'Create or Update app result',
    })
    .input(type(type({ appId: 'string' })).and(TenantInputV2Schema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' })),
  postRecipeMultitenancyAppRemove: oc
    .route({
      method: 'POST',
      path: '/recipe/multitenancy/app/remove',
      tags: ['Multitenancy Recipe'],
      description:
        'Delete an app.\n\nRequest must originate from public app and tenant.\n\nNote: No tenants (other than the public tenant) must belong to the app to be able to delete it.\n',
      successDescription: 'Remove app result',
    })
    .input(type({ appId: 'string' }))
    .output(type({ status: StatusOKSchema, didExist: 'boolean' })),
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
      type({
        status: StatusOKSchema,
        apps: type(
          type({ 'appId?': 'string', 'tenants?': type(TenantConfigSchema).array() }),
        ).array(),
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
      type({
        status: StatusOKSchema,
        apps: type(
          type({ 'appId?': 'string', 'tenants?': type(TenantConfigV2Schema).array() }),
        ).array(),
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
    .input(type(type({ tenantId: TenantIdSchema })).and(TenantInputSchema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' })),
  putAppidAppIdRecipeMultitenancyTenantV2: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/multitenancy/tenant/v2',
      tags: ['Multitenancy Recipe'],
      description:
        "Creates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the tenant.\n- `[]` (empty array): No login methods will be enabled for the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the tenant. For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new tenant, all the login methods will be disabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the tenant must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n",
      successDescription: 'Create or Update tenant result',
    })
    .input(type(type({ tenantId: TenantIdSchema })).and(TenantInputV2Schema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' })),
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
      type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigSchema)).or(
        type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
      ),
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
      type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigV2Schema)).or(
        type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
      ),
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
      type({
        status: StatusOKSchema,
        config: type(
          type({
            'key?': 'string',
            'valueType?': "'string' | 'number' | 'boolean' | null",
            'value?': 'string | number | boolean | null',
            'description?': 'string',
            'isDifferentAcrossTenants?': 'boolean',
            'possibleValues?': 'string[] | null',
            'isNullable?': 'boolean',
            'defaultValue?': 'string | number | boolean | null',
            'isPluginProperty?': 'boolean',
            'isPluginPropertyEditable?': 'boolean',
          }),
        ).array(),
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
    .input(type({ tenantId: TenantIdSchema }))
    .output(type({ status: StatusOKSchema, didExist: 'boolean' })),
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
    .output(type({ status: StatusOKSchema, tenants: type(TenantConfigSchema).array() })),
  getAppidAppIdRecipeMultitenancyTenantListV2: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all tenants in an app.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public tenant.\n',
      successDescription: 'List of tenants',
    })
    .output(type({ status: StatusOKSchema, tenants: type(TenantConfigV2Schema).array() })),
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
      tags: ['Multitenancy Recipe'],
      description:
        'Creates or updates ThirdParty Provider Config for a tenant.\n\nIf `skipValidation` is set to true, the config will be saved without any validation.\n\nIf the config already exists for the given `tenantId` and `thirdPartyId`, the config in the core will be completely replaced with the config provided in the request body.\n\n**Validations done by the core:**\n\n`thirdPartyId` and `name` are required\n\nCommon to all providers:\n  - `clients` list:\n    - can be undefined or empty\n    - if contains 1 element, clientType can be empty or undefined\n    - if contains more than 1 element, clientType must be defined and unique\n  - for each element in `clients`:\n    - `clientId` must not be empty\n\nBuilt-in provider\'s specific validation is invoked if the `thirdPartyId` starts with the provider\'s id\n\nApple (id: apple):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `clientSecret` must be empty or undefined\n      - `additionalConfig` should contain the following keys:\n        - `keyId` must be a non empty string\n        - `teamId` must be a non empty string\n        - `privateKey` must be a non empty string\n\nGoogle Workspaces (id: google-workspaces):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `additionalConfig` may contain the key `hd`\n        - `hd` is optional\n        - if specified, it must be either `"*"`, or a valid domain\n\nBoxy SAML (id: boxy-saml):\n  - `clients`\n    - `additionalConfig` in the each element must contain `boxyURL` and must be non-empty string\n',
      successDescription: 'Create or Update result',
    })
    .input(type({ config: ThirdPartyProviderConfigSchema, 'skipValidation?': 'boolean' }))
    .output(
      type(type({ status: StatusOKSchema, createdNew: 'boolean' })).or(
        type({ status: "'CONFIG_VALIDATION_ERROR'", reason: 'string' }),
      ),
    ),
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
      tags: ['Multitenancy Recipe'],
      description: 'Delete ThirdParty Provider config for a tenant.\n',
      successDescription: 'Remove thirdParty config result',
    })
    .input(type({ thirdPartyId: ThirdPartyIdSchema }))
    .output(type({ 'status?': StatusOKSchema, 'didConfigExist?': 'boolean' })),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUser: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
      tags: ['Multitenancy Recipe'],
      description:
        "Add user's association with the tenant.\n\nUser will be added to the tenant based on the url prefix of the request.\n\nNote: To associate a user to a tenant, the tenant must be in the same database\nand user must already exist in the app\n",
      successDescription: 'Association result',
    })
    .input(type({ recipeUserId: UserIdSchema }))
    .output(
      type(
        type(type({ status: StatusOKSchema, wasAlreadyAssociated: 'boolean' })).or(
          type({
            status:
              "'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR' | 'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR'",
          }),
        ),
      ).or(type({ 'status?': "'ASSOCIATION_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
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
    .input(type({ recipeUserId: UserIdSchema }))
    .output(type({ status: StatusOKSchema, wasAssociated: 'boolean' })),
  getAppidAppIdRecipeOauthClients: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/clients',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Client\n',
      successDescription: 'OAuth2 Client Result',
    })
    .input(type({ clientId: type('string') }))
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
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
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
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
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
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
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'clientName?': type('string'),
      }),
    )
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'clients?': type(OauthClientSchema).array(),
          'nextPaginationToken?': 'string',
        }),
      ).or(OauthErrorSchema),
    ),
  postAppidAppIdRecipeOauthClientsRemove: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/clients/remove',
      tags: ['OAuth2Provider Recipe'],
      description: 'Remove OAuth2 Client\n',
      successDescription: 'OAuth2 Client Result',
    })
    .input(type({ 'clientId?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema)),
  getAppidAppIdRecipeOauthAuthRequestsConsent: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/auth/requests/consent',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Consent Request\n',
      successDescription: 'OAuth2 Consent Request Result',
    })
    .input(type({ consentChallenge: type('string') }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'client?': OauthClientSchema,
          'requestedScope?': 'string[]',
          'requestedAudience?': 'string[]',
          'requestedClaims?': type({
            'idToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
          }),
          'loginHint?': 'string',
          'uiLocales?': 'string[]',
          'acrValues?': 'string[]',
          'subject?': 'string',
          'requestUrl?': 'string',
          'skip?': 'boolean',
          'clientId?': 'string',
          'redirectUri?': 'string',
          'forceSubjectIdentifier?': 'string',
          'requestedAccessTokenAudience?': 'string[]',
          'context?': type({}),
          'sessionId?': 'string',
          'loginSessionId?': 'string',
          'loginChallenge?': 'string',
          'loginRequestedAt?': 'string',
          'consentRequestedAt?': 'string',
          'consentChallenge?': 'string',
          'consentSkip?': 'boolean',
          'consentRemember?': 'boolean',
          'consentRememberFor?': 'number.integer',
          'consentError?': type({ 'name?': 'string', 'description?': 'string' }),
          'consentErrorDebug?': 'string',
          'consentErrorDescription?': 'string',
          'consentErrorHint?': 'string',
          'consentErrorCode?': 'string',
          'consentStatusCode?': 'number.integer',
          'sessionIdToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
          'sessionAccessToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
          'sessionToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
        }),
      ).or(OauthErrorSchema),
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
      type({
        consentChallenge: type('string'),
        'context?': type({}),
        'grantAccessTokenAudience?': type('string[]'),
        'grantScope?': type('string[]'),
        'handledAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'remember?': type('boolean'),
        'rememberFor?': type('number.integer'),
        'session?': type({ 'accessToken?': 'unknown', 'idToken?': 'unknown' }),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema),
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
      type({
        consentChallenge: type('string'),
        'error?': type('string'),
        'errorDebug?': type('string'),
        'errorDescription?': type('string'),
        'errorHint?': type('string'),
        'statusCode?': type('number.integer'),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema),
    ),
  getAppidAppIdRecipeOauthAuthRequestsLogin: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/auth/requests/login',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Login Request\n',
      successDescription: 'OAuth2 Login Result',
    })
    .input(type({ loginChallenge: type('string') }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'challenge?': 'string',
          'client?': OauthClientSchema,
          'oidcContext?': type({
            'acrValues?': 'string[]',
            'display?': 'string',
            'idTokenHintClaims?': type({}),
            'loginHint?': 'string',
            'uiLocales?': 'string[]',
            'requestUrl?': 'string',
            'requestedAccessTokenAudience?': 'string[]',
            'requestedScope?': 'string[]',
            'sessionId?': 'string',
            'skip?': 'boolean',
            'subject?': 'string',
          }),
        }),
      ).or(OauthErrorSchema),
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
      type({
        loginChallenge: type('string'),
        'acr?': type('string'),
        'amr?': type('string[]'),
        'context?': type('string | null'),
        'extendSessionLifespan?': type('boolean'),
        'forceSubjectIdentifier?': type('string'),
        'identityProviderSessionId?': type('string'),
        'remember?': type('boolean'),
        'rememberFor?': type('number.integer'),
        subject: type('string'),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema),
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
      type({
        loginChallenge: type('string'),
        'error?': type('string'),
        'errorDebug?': type('string'),
        'errorDescription?': type('string'),
        'errorHint?': type('string'),
        'statusCode?': type('number.integer'),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema),
    ),
  putAppidAppIdRecipeOauthAuthRequestsLogoutAccept: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Logout Request\n',
      successDescription: 'OAuth2 Logout Result',
    })
    .input(type({ 'challenge?': 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema),
    ),
  putAppidAppIdRecipeOauthAuthRequestsLogoutReject: oc
    .route({
      method: 'PUT',
      path: '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Logout Request\n',
      successDescription: 'OAuth2 Logout Result',
    })
    .input(type({ 'challenge?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema })).or(OauthErrorSchema)),
  postAppidAppIdRecipeOauthSessionRevoke: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/session/revoke',
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Session\n',
      successDescription: 'OAuth2 Session Revocation Result',
    })
    .input(type({ 'sessionHandle?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema)),
  postAppidAppIdRecipeOauthTokenRevoke: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/token/revoke',
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      successDescription: 'OAuth2 Token Revocation Result',
    })
    .input(type({ 'token?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema)),
  postAppidAppIdRecipeOauthTokensRevoke: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/tokens/revoke',
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      successDescription: 'OAuth2 Token Revocation Result',
    })
    .input(type({ 'client_id?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema)),
  getAppidAppIdRecipeOauthAuth: oc
    .route({
      method: 'GET',
      path: '/appid-<appId>/recipe/oauth/auth',
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Auth\n',
      successDescription: 'OAuth2 Auth Result',
    })
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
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
      type({
        'iss?': 'string',
        'inputBody?': type({}),
        'useStaticSigningKey?': 'boolean',
        'authorizationHeader?': 'string',
      }),
    )
    .output(
      type(
        type({
          status: StatusOKSchema,
          access_token: 'string',
          'expires_in?': 'number.integer',
          'id_token?': 'string',
          'refresh_token?': 'string',
          'scope?': 'string',
          'token_type?': 'string',
        }),
      ).or(OauthErrorSchema),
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
      type({
        'clientId?': type('string'),
        'idTokenHint?': type('string'),
        'postLogoutRedirectUri?': type('string'),
        'state?': type('string'),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema),
    ),
  postAppidAppIdRecipeOauthIntrospect: oc
    .route({
      method: 'POST',
      path: '/appid-<appId>/recipe/oauth/introspect',
      tags: ['OAuth2Provider Recipe'],
      description: 'Introspect OAuth2 Token\n',
      successDescription: 'OAuth2 Token Introspection Result',
    })
    .input(type({ token: 'string' }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'active?': 'boolean',
          'iat?': 'number.integer',
          'exp?': 'number.integer',
          'client_id?': 'string',
          'iss?': 'string',
          'jti?': 'string',
          'nbf?': 'number.integer',
          'scp?': 'string[]',
          'sub?': 'string',
          'stt?': 'number.integer',
          'sessionHandle?': 'string',
          'rsub?': 'string',
          'tId?': 'string',
          'gid?': 'string',
          'token_type?': 'string',
          'token_use?': 'string',
        }),
      ).or(OauthErrorSchema),
    ),
}
