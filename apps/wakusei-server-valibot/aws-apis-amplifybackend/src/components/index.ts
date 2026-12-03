import * as v from 'valibot'

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const CloneBackendResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type CloneBackendResponseSchema = v.InferOutput<typeof CloneBackendResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundExceptionSchema = v.InferOutput<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = v.any()

export type GatewayTimeoutExceptionSchema = v.InferOutput<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestExceptionSchema = v.InferOutput<typeof BadRequestExceptionSchema>

export const CreateBackendResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type CreateBackendResponseSchema = v.InferOutput<typeof CreateBackendResponseSchema>

export const CreateBackendAPIResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type CreateBackendAPIResponseSchema = v.InferOutput<typeof CreateBackendAPIResponseSchema>

export const ModeSchema = v.picklist([
  'API_KEY',
  'AWS_IAM',
  'AMAZON_COGNITO_USER_POOLS',
  'OPENID_CONNECT',
])

export type ModeSchema = v.InferOutput<typeof ModeSchema>

export const DoubleSchema = v.number()

export type DoubleSchema = v.InferOutput<typeof DoubleSchema>

export const BackendAPIAppSyncAuthSettingsSchema = v.pipe(
  v.partial(
    v.object({
      CognitoUserPoolId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Cognito user pool ID, if Amazon Cognito was used as an authentication setting to access your data models.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The API key description for API_KEY, if it was used as an authentication mechanism to access your data models.',
          ),
        ),
      ]),
      ExpirationTime: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The API key expiration time for API_KEY, if it was used as an authentication mechanism to access your data models.',
          ),
        ),
      ]),
      OpenIDAuthTTL: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The expiry time for the OpenID authentication mechanism.')),
      ]),
      OpenIDClientId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The clientID for openID, if openID was used as an authentication setting to access your data models.',
          ),
        ),
      ]),
      OpenIDIatTTL: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The expiry time for the OpenID authentication mechanism.')),
      ]),
      OpenIDIssueURL: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The openID issuer URL, if openID was used as an authentication setting to access your data models.',
          ),
        ),
      ]),
      OpenIDProviderName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OpenID provider name, if OpenID was used as an authentication mechanism to access your data models.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The authentication settings for accessing provisioned data models in your Amplify project.',
  ),
)

export type BackendAPIAppSyncAuthSettingsSchema = v.InferOutput<
  typeof BackendAPIAppSyncAuthSettingsSchema
>

export const BackendAPIAuthTypeSchema = v.pipe(
  v.partial(
    v.object({
      Mode: v.intersect([
        ModeSchema,
        v.pipe(v.any(), v.description('Describes the authentication mode.')),
      ]),
      Settings: v.intersect([
        BackendAPIAppSyncAuthSettingsSchema,
        v.pipe(v.any(), v.description('Describes settings for the authentication mode.')),
      ]),
    }),
  ),
  v.description('Describes the auth types for your configured data models.'),
)

export type BackendAPIAuthTypeSchema = v.InferOutput<typeof BackendAPIAuthTypeSchema>

export const ListOfBackendAPIAuthTypeSchema = v.array(BackendAPIAuthTypeSchema)

export type ListOfBackendAPIAuthTypeSchema = v.InferOutput<typeof ListOfBackendAPIAuthTypeSchema>

export const ResolutionStrategySchema = v.picklist([
  'OPTIMISTIC_CONCURRENCY',
  'LAMBDA',
  'AUTOMERGE',
  'NONE',
])

export type ResolutionStrategySchema = v.InferOutput<typeof ResolutionStrategySchema>

export const BackendAPIConflictResolutionSchema = v.pipe(
  v.partial(
    v.object({
      ResolutionStrategy: v.intersect([
        ResolutionStrategySchema,
        v.pipe(v.any(), v.description('The strategy for conflict resolution.')),
      ]),
    }),
  ),
  v.description(
    'Describes the conflict resolution configuration for your data model configured in your Amplify project.',
  ),
)

export type BackendAPIConflictResolutionSchema = v.InferOutput<
  typeof BackendAPIConflictResolutionSchema
>

export const CreateBackendAuthResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type CreateBackendAuthResponseSchema = v.InferOutput<typeof CreateBackendAuthResponseSchema>

export const AuthResourcesSchema = v.picklist(['USER_POOL_ONLY', 'IDENTITY_POOL_AND_USER_POOL'])

export type AuthResourcesSchema = v.InferOutput<typeof AuthResourcesSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const CreateBackendAuthIdentityPoolConfigSchema = v.pipe(
  v.object({
    IdentityPoolName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Name of the Amazon Cognito identity pool used for authorization.'),
      ),
    ]),
    UnauthenticatedLogin: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Set to true or false based on whether you want to enable guest authorization to your Amplify app.',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes authorization configurations for the auth resources, configured as a part of your Amplify project.',
  ),
)

export type CreateBackendAuthIdentityPoolConfigSchema = v.InferOutput<
  typeof CreateBackendAuthIdentityPoolConfigSchema
>

export const ServiceSchema = v.literal('COGNITO')

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const DeliveryMethodSchema = v.pipe(
  v.picklist(['EMAIL', 'SMS']),
  v.description('The type of verification message to send.'),
)

export type DeliveryMethodSchema = v.InferOutput<typeof DeliveryMethodSchema>

export const EmailSettingsSchema = v.pipe(
  v.partial(
    v.object({
      EmailMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The contents of the email message.')),
      ]),
      EmailSubject: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The contents of the subject line of the email message.')),
      ]),
    }),
  ),
  v.description('The configuration for the email sent when an app user forgets their password.'),
)

export type EmailSettingsSchema = v.InferOutput<typeof EmailSettingsSchema>

export const SmsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      SmsMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The contents of the SMS message.')),
      ]),
    }),
  ),
  v.description('SMS settings for authentication.'),
)

export type SmsSettingsSchema = v.InferOutput<typeof SmsSettingsSchema>

export const CreateBackendAuthForgotPasswordConfigSchema = v.pipe(
  v.object({
    DeliveryMethod: v.intersect([
      DeliveryMethodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users who want to recover their password.',
        ),
      ),
    ]),
    EmailSettings: v.optional(
      v.intersect([
        EmailSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
          ),
        ),
      ]),
    ),
    SmsSettings: v.optional(
      v.intersect([
        SmsSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an app user forgets their password.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  ),
)

export type CreateBackendAuthForgotPasswordConfigSchema = v.InferOutput<
  typeof CreateBackendAuthForgotPasswordConfigSchema
>

export const MFAModeSchema = v.picklist(['ON', 'OFF', 'OPTIONAL'])

export type MFAModeSchema = v.InferOutput<typeof MFAModeSchema>

export const MfaTypesElementSchema = v.picklist(['SMS', 'TOTP'])

export type MfaTypesElementSchema = v.InferOutput<typeof MfaTypesElementSchema>

export const ListOfMfaTypesElementSchema = v.array(MfaTypesElementSchema)

export type ListOfMfaTypesElementSchema = v.InferOutput<typeof ListOfMfaTypesElementSchema>

export const SettingsSchema = v.pipe(
  v.partial(
    v.object({
      MfaTypes: v.intersect([
        ListOfMfaTypesElementSchema,
        v.pipe(v.any(), v.description('The supported MFA types.')),
      ]),
      SmsMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the SMS message.')),
      ]),
    }),
  ),
  v.description('The settings of your MFA configuration for the backend of your Amplify project.'),
)

export type SettingsSchema = v.InferOutput<typeof SettingsSchema>

export const CreateBackendAuthMFAConfigSchema = v.pipe(
  v.object({
    MFAMode: v.intersect([
      MFAModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether MFA should be [ON, OFF, or OPTIONAL] for authentication in your Amplify project.',
        ),
      ),
    ]),
    Settings: v.optional(
      v.intersect([
        SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration settings and methods for your Amplify app users to use MFA.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
  ),
)

export type CreateBackendAuthMFAConfigSchema = v.InferOutput<
  typeof CreateBackendAuthMFAConfigSchema
>

export const OAuthGrantTypeSchema = v.picklist(['CODE', 'IMPLICIT'])

export type OAuthGrantTypeSchema = v.InferOutput<typeof OAuthGrantTypeSchema>

export const OAuthScopesElementSchema = v.picklist([
  'PHONE',
  'EMAIL',
  'OPENID',
  'PROFILE',
  'AWS_COGNITO_SIGNIN_USER_ADMIN',
])

export type OAuthScopesElementSchema = v.InferOutput<typeof OAuthScopesElementSchema>

export const ListOfOAuthScopesElementSchema = v.array(OAuthScopesElementSchema)

export type ListOfOAuthScopesElementSchema = v.InferOutput<typeof ListOfOAuthScopesElementSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfStringSchema = v.InferOutput<typeof ListOfStringSchema>

export const BackendAuthSocialProviderConfigSchema = v.pipe(
  v.partial(
    v.object({
      ClientId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the client_id, which can be obtained from the third-party social federation provider.',
          ),
        ),
      ]),
      ClientSecret: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the client_secret, which can be obtained from third-party social federation providers.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes third-party social federation configurations for allowing your app users to sign in using OAuth.',
  ),
)

export type BackendAuthSocialProviderConfigSchema = v.InferOutput<
  typeof BackendAuthSocialProviderConfigSchema
>

export const BackendAuthAppleProviderConfigSchema = v.pipe(
  v.partial(
    v.object({
      ClientId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Describes the client_id (also called Services ID) that comes from Apple.'),
        ),
      ]),
      KeyId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Describes the key_id that comes from Apple.')),
      ]),
      PrivateKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Describes the private_key that comes from Apple.')),
      ]),
      TeamId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Describes the team_id that comes from Apple.')),
      ]),
    }),
  ),
  v.description(
    'Describes Apple social federation configurations for allowing your app users to sign in using OAuth.',
  ),
)

export type BackendAuthAppleProviderConfigSchema = v.InferOutput<
  typeof BackendAuthAppleProviderConfigSchema
>

export const SocialProviderSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Facebook: BackendAuthSocialProviderConfigSchema,
      Google: BackendAuthSocialProviderConfigSchema,
      LoginWithAmazon: BackendAuthSocialProviderConfigSchema,
      SignInWithApple: BackendAuthAppleProviderConfigSchema,
    }),
  ),
  v.description(
    'The settings for using the social identity providers for access to your Amplify app.',
  ),
)

export type SocialProviderSettingsSchema = v.InferOutput<typeof SocialProviderSettingsSchema>

export const CreateBackendAuthOAuthConfigSchema = v.pipe(
  v.object({
    DomainPrefix: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The domain prefix for your Amplify app.')),
      ]),
    ),
    OAuthGrantType: v.intersect([
      OAuthGrantTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The OAuth grant type that you use to allow app users to authenticate from your Amplify app.',
        ),
      ),
    ]),
    OAuthScopes: v.intersect([
      ListOfOAuthScopesElementSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of OAuth-related flows used to allow your app users to authenticate from your Amplify app.',
        ),
      ),
    ]),
    RedirectSignInURIs: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('The redirected URI for signing in to your Amplify app.')),
    ]),
    RedirectSignOutURIs: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description('Redirect URLs that OAuth uses when a user signs out of an Amplify app.'),
      ),
    ]),
    SocialProviderSettings: v.optional(
      v.intersect([
        SocialProviderSettingsSchema,
        v.pipe(
          v.any(),
          v.description('The settings for using social providers to access your Amplify app.'),
        ),
      ]),
    ),
  }),
  v.description('Creates the OAuth configuration for your Amplify project.'),
)

export type CreateBackendAuthOAuthConfigSchema = v.InferOutput<
  typeof CreateBackendAuthOAuthConfigSchema
>

export const AdditionalConstraintsElementSchema = v.picklist([
  'REQUIRE_DIGIT',
  'REQUIRE_LOWERCASE',
  'REQUIRE_SYMBOL',
  'REQUIRE_UPPERCASE',
])

export type AdditionalConstraintsElementSchema = v.InferOutput<
  typeof AdditionalConstraintsElementSchema
>

export const ListOfAdditionalConstraintsElementSchema = v.array(AdditionalConstraintsElementSchema)

export type ListOfAdditionalConstraintsElementSchema = v.InferOutput<
  typeof ListOfAdditionalConstraintsElementSchema
>

export const CreateBackendAuthPasswordPolicyConfigSchema = v.pipe(
  v.object({
    AdditionalConstraints: v.optional(
      v.intersect([
        ListOfAdditionalConstraintsElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional constraints for the password used to access the backend of your Amplify project.',
          ),
        ),
      ]),
    ),
    MinimumLength: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum length of the password used to access the backend of your Amplify project.',
        ),
      ),
    ]),
  }),
  v.description('The password policy configuration for the backend to your Amplify project.'),
)

export type CreateBackendAuthPasswordPolicyConfigSchema = v.InferOutput<
  typeof CreateBackendAuthPasswordPolicyConfigSchema
>

export const RequiredSignUpAttributesElementSchema = v.picklist([
  'ADDRESS',
  'BIRTHDATE',
  'EMAIL',
  'FAMILY_NAME',
  'GENDER',
  'GIVEN_NAME',
  'LOCALE',
  'MIDDLE_NAME',
  'NAME',
  'NICKNAME',
  'PHONE_NUMBER',
  'PICTURE',
  'PREFERRED_USERNAME',
  'PROFILE',
  'UPDATED_AT',
  'WEBSITE',
  'ZONE_INFO',
])

export type RequiredSignUpAttributesElementSchema = v.InferOutput<
  typeof RequiredSignUpAttributesElementSchema
>

export const ListOfRequiredSignUpAttributesElementSchema = v.array(
  RequiredSignUpAttributesElementSchema,
)

export type ListOfRequiredSignUpAttributesElementSchema = v.InferOutput<
  typeof ListOfRequiredSignUpAttributesElementSchema
>

export const SignInMethodSchema = v.picklist([
  'EMAIL',
  'EMAIL_AND_PHONE_NUMBER',
  'PHONE_NUMBER',
  'USERNAME',
])

export type SignInMethodSchema = v.InferOutput<typeof SignInMethodSchema>

export const CreateBackendAuthVerificationMessageConfigSchema = v.pipe(
  v.object({
    DeliveryMethod: v.intersect([
      DeliveryMethodSchema,
      v.pipe(v.any(), v.description('The type of verification message to send.')),
    ]),
    EmailSettings: v.optional(
      v.intersect([
        EmailSettingsSchema,
        v.pipe(v.any(), v.description('The settings for the email message.')),
      ]),
    ),
    SmsSettings: v.optional(
      v.intersect([
        SmsSettingsSchema,
        v.pipe(v.any(), v.description('The settings for the SMS message.')),
      ]),
    ),
  }),
  v.description(
    'Creates an email or SMS verification message for the auth resource configured for your Amplify project.',
  ),
)

export type CreateBackendAuthVerificationMessageConfigSchema = v.InferOutput<
  typeof CreateBackendAuthVerificationMessageConfigSchema
>

export const CreateBackendAuthUserPoolConfigSchema = v.pipe(
  v.object({
    ForgotPassword: v.optional(
      v.intersect([
        CreateBackendAuthForgotPasswordConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> Describes the forgotten password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
    ),
    Mfa: v.optional(
      v.intersect([
        CreateBackendAuthMFAConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
          ),
        ),
      ]),
    ),
    OAuth: v.optional(
      v.intersect([
        CreateBackendAuthOAuthConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
    ),
    PasswordPolicy: v.optional(
      v.intersect([
        CreateBackendAuthPasswordPolicyConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
    ),
    RequiredSignUpAttributes: v.intersect([
      ListOfRequiredSignUpAttributesElementSchema,
      v.pipe(
        v.any(),
        v.description('The required attributes to sign up new users in the user pool.'),
      ),
    ]),
    SignInMethod: v.intersect([
      SignInMethodSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the sign-in methods that your Amplify app users use to log in using the Amazon Cognito user pool, configured as a part of your Amplify project.',
        ),
      ),
    ]),
    UserPoolName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Cognito user pool name.')),
    ]),
    VerificationMessage: v.optional(
      v.intersect([
        CreateBackendAuthVerificationMessageConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the Amazon Cognito user pool configuration for the auth resource to be configured for your Amplify project.',
  ),
)

export type CreateBackendAuthUserPoolConfigSchema = v.InferOutput<
  typeof CreateBackendAuthUserPoolConfigSchema
>

export const CreateBackendConfigResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type CreateBackendConfigResponseSchema = v.InferOutput<
  typeof CreateBackendConfigResponseSchema
>

export const CreateBackendStorageResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type CreateBackendStorageResponseSchema = v.InferOutput<
  typeof CreateBackendStorageResponseSchema
>

export const AuthenticatedElementSchema = v.picklist(['READ', 'CREATE_AND_UPDATE', 'DELETE'])

export type AuthenticatedElementSchema = v.InferOutput<typeof AuthenticatedElementSchema>

export const ListOfAuthenticatedElementSchema = v.array(AuthenticatedElementSchema)

export type ListOfAuthenticatedElementSchema = v.InferOutput<
  typeof ListOfAuthenticatedElementSchema
>

export const UnAuthenticatedElementSchema = v.picklist(['READ', 'CREATE_AND_UPDATE', 'DELETE'])

export type UnAuthenticatedElementSchema = v.InferOutput<typeof UnAuthenticatedElementSchema>

export const ListOfUnAuthenticatedElementSchema = v.array(UnAuthenticatedElementSchema)

export type ListOfUnAuthenticatedElementSchema = v.InferOutput<
  typeof ListOfUnAuthenticatedElementSchema
>

export const BackendStoragePermissionsSchema = v.pipe(
  v.object({
    Authenticated: v.intersect([
      ListOfAuthenticatedElementSchema,
      v.pipe(
        v.any(),
        v.description(
          'Lists all authenticated user read, write, and delete permissions for your S3 bucket.',
        ),
      ),
    ]),
    UnAuthenticated: v.optional(
      v.intersect([
        ListOfUnAuthenticatedElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists all unauthenticated user read, write, and delete permissions for your S3 bucket.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the read, write, and delete permissions users have against your storage S3 bucket.',
  ),
)

export type BackendStoragePermissionsSchema = v.InferOutput<typeof BackendStoragePermissionsSchema>

export const ServiceNameSchema = v.literal('S3')

export type ServiceNameSchema = v.InferOutput<typeof ServiceNameSchema>

export const CreateTokenResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    ChallengeCode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('One-time challenge code for authenticating into the Amplify Admin UI.'),
      ),
    ]),
    SessionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique ID provided when creating a new challenge token.')),
    ]),
    Ttl: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The expiry time for the one-time generated token code.')),
    ]),
  }),
)

export type CreateTokenResponseSchema = v.InferOutput<typeof CreateTokenResponseSchema>

export const DeleteBackendResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type DeleteBackendResponseSchema = v.InferOutput<typeof DeleteBackendResponseSchema>

export const DeleteBackendAPIResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type DeleteBackendAPIResponseSchema = v.InferOutput<typeof DeleteBackendAPIResponseSchema>

export const DeleteBackendAuthResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type DeleteBackendAuthResponseSchema = v.InferOutput<typeof DeleteBackendAuthResponseSchema>

export const DeleteBackendStorageResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type DeleteBackendStorageResponseSchema = v.InferOutput<
  typeof DeleteBackendStorageResponseSchema
>

export const DeleteTokenResponseSchema = v.partial(
  v.object({
    IsSuccess: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether the request succeeded or failed.')),
    ]),
  }),
)

export type DeleteTokenResponseSchema = v.InferOutput<typeof DeleteTokenResponseSchema>

export const GenerateBackendAPIModelsResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type GenerateBackendAPIModelsResponseSchema = v.InferOutput<
  typeof GenerateBackendAPIModelsResponseSchema
>

export const GetBackendResponseSchema = v.partial(
  v.object({
    AmplifyFeatureFlags: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A stringified version of the cli.json file for your Amplify project.'),
      ),
    ]),
    AmplifyMetaConfig: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A stringified version of the current configs for your Amplify project.'),
      ),
    ]),
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    AppName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the app.'))]),
    BackendEnvironmentList: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('A list of backend environments in an array.')),
    ]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request failed, this is the returned error.')),
    ]),
  }),
)

export type GetBackendResponseSchema = v.InferOutput<typeof GetBackendResponseSchema>

export const BackendAPIResourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      AdditionalAuthTypes: v.intersect([
        ListOfBackendAPIAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional authentication methods used to interact with your data models.',
          ),
        ),
      ]),
      ApiName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The API name used to interact with the data model, configured as a part of your Amplify project.',
          ),
        ),
      ]),
      ConflictResolution: v.intersect([
        BackendAPIConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conflict resolution strategy for your data stored in the data models.',
          ),
        ),
      ]),
      DefaultAuthType: v.intersect([
        BackendAPIAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default authentication type for interacting with the configured data models in your Amplify project.',
          ),
        ),
      ]),
      Service: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The service used to provision and interact with the data model.'),
        ),
      ]),
      TransformSchema: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The definition of the data model in the annotated transform of the GraphQL schema.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The resource config for the data model, configured as a part of the Amplify project.',
  ),
)

export type BackendAPIResourceConfigSchema = v.InferOutput<typeof BackendAPIResourceConfigSchema>

export const GetBackendAPIResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    ResourceConfig: v.intersect([
      BackendAPIResourceConfigSchema,
      v.pipe(v.any(), v.description('The resource configuration for this response object.')),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
)

export type GetBackendAPIResponseSchema = v.InferOutput<typeof GetBackendAPIResponseSchema>

export const StatusSchema = v.picklist(['LATEST', 'STALE'])

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const GetBackendAPIModelsResponseSchema = v.partial(
  v.object({
    Models: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Stringified JSON of the datastore model.')),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
    ModelIntrospectionSchema: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Stringified JSON of the model introspection schema for an existing backend API resource.',
        ),
      ),
    ]),
  }),
)

export type GetBackendAPIModelsResponseSchema = v.InferOutput<
  typeof GetBackendAPIModelsResponseSchema
>

export const CreateBackendAuthResourceConfigSchema = v.pipe(
  v.object({
    AuthResources: v.intersect([
      AuthResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines whether you want to configure only authentication or both authentication and authorization settings.',
        ),
      ),
    ]),
    IdentityPoolConfigs: v.optional(
      v.intersect([
        CreateBackendAuthIdentityPoolConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
          ),
        ),
      ]),
    ),
    Service: v.intersect([
      ServiceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the service name to use when configuring an authentication resource in your Amplify project.',
        ),
      ),
    ]),
    UserPoolConfigs: v.intersect([
      CreateBackendAuthUserPoolConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
        ),
      ),
    ]),
  }),
  v.description(
    'Defines the resource configuration when creating an auth resource in your Amplify project.',
  ),
)

export type CreateBackendAuthResourceConfigSchema = v.InferOutput<
  typeof CreateBackendAuthResourceConfigSchema
>

export const GetBackendAuthResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    ResourceConfig: v.intersect([
      CreateBackendAuthResourceConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource configuration for authorization requests to the backend of your Amplify project.',
        ),
      ),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
)

export type GetBackendAuthResponseSchema = v.InferOutput<typeof GetBackendAuthResponseSchema>

export const GetBackendJobResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    CreateTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time when the job was created.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
    UpdateTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time when the job was last updated.')),
    ]),
  }),
)

export type GetBackendJobResponseSchema = v.InferOutput<typeof GetBackendJobResponseSchema>

export const GetBackendStorageResourceConfigSchema = v.pipe(
  v.object({
    BucketName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the S3 bucket.'))]),
    ),
    Imported: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Returns True if the storage resource has been imported.')),
    ]),
    Permissions: v.optional(
      v.intersect([
        BackendStoragePermissionsSchema,
        v.pipe(
          v.any(),
          v.description('The authorization configuration for the storage S3 bucket.'),
        ),
      ]),
    ),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the storage service.')),
    ]),
  }),
  v.description('The details for a backend storage resource.'),
)

export type GetBackendStorageResourceConfigSchema = v.InferOutput<
  typeof GetBackendStorageResourceConfigSchema
>

export const GetBackendStorageResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    ResourceConfig: v.intersect([
      GetBackendStorageResourceConfigSchema,
      v.pipe(
        v.any(),
        v.description('The resource configuration for the backend storage resource.'),
      ),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the storage resource.')),
    ]),
  }),
)

export type GetBackendStorageResponseSchema = v.InferOutput<typeof GetBackendStorageResponseSchema>

export const GetTokenResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    ChallengeCode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The one-time challenge code for authenticating into the Amplify Admin UI.'),
      ),
    ]),
    SessionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique ID provided when creating a new challenge token.')),
    ]),
    Ttl: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The expiry time for the one-time generated token code.')),
    ]),
  }),
)

export type GetTokenResponseSchema = v.InferOutput<typeof GetTokenResponseSchema>

export const ImportBackendAuthResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type ImportBackendAuthResponseSchema = v.InferOutput<typeof ImportBackendAuthResponseSchema>

export const ImportBackendStorageResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type ImportBackendStorageResponseSchema = v.InferOutput<
  typeof ImportBackendStorageResponseSchema
>

export const BackendJobRespObjSchema = v.pipe(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    CreateTime: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the job was created.')),
      ]),
    ),
    Error: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
    ),
    JobId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    ),
    Operation: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the operation.'))]),
    ),
    Status: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    ),
    UpdateTime: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the job was last updated.')),
      ]),
    ),
  }),
  v.description('The response object for this operation.'),
)

export type BackendJobRespObjSchema = v.InferOutput<typeof BackendJobRespObjSchema>

export const ListOfBackendJobRespObjSchema = v.array(BackendJobRespObjSchema)

export type ListOfBackendJobRespObjSchema = v.InferOutput<typeof ListOfBackendJobRespObjSchema>

export const ListBackendJobsResponseSchema = v.partial(
  v.object({
    Jobs: v.intersect([
      ListOfBackendJobRespObjSchema,
      v.pipe(v.any(), v.description('An array of jobs and their properties.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
  }),
)

export type ListBackendJobsResponseSchema = v.InferOutput<typeof ListBackendJobsResponseSchema>

export const S3BucketInfoSchema = v.pipe(
  v.partial(
    v.object({
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The creation date of the S3 bucket.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket.')),
      ]),
    }),
  ),
  v.description('Describes the metadata of the S3 bucket.'),
)

export type S3BucketInfoSchema = v.InferOutput<typeof S3BucketInfoSchema>

export const ListOfS3BucketInfoSchema = v.array(S3BucketInfoSchema)

export type ListOfS3BucketInfoSchema = v.InferOutput<typeof ListOfS3BucketInfoSchema>

export const ListS3BucketsResponseSchema = v.partial(
  v.object({
    Buckets: v.intersect([
      ListOfS3BucketInfoSchema,
      v.pipe(v.any(), v.description('The list of S3 buckets.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  }),
)

export type ListS3BucketsResponseSchema = v.InferOutput<typeof ListS3BucketsResponseSchema>

export const RemoveAllBackendsResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type RemoveAllBackendsResponseSchema = v.InferOutput<typeof RemoveAllBackendsResponseSchema>

export const RemoveBackendConfigResponseSchema = v.partial(
  v.object({
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
  }),
)

export type RemoveBackendConfigResponseSchema = v.InferOutput<
  typeof RemoveBackendConfigResponseSchema
>

export const UpdateBackendAPIResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type UpdateBackendAPIResponseSchema = v.InferOutput<typeof UpdateBackendAPIResponseSchema>

export const UpdateBackendAuthResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type UpdateBackendAuthResponseSchema = v.InferOutput<typeof UpdateBackendAuthResponseSchema>

export const UpdateBackendAuthIdentityPoolConfigSchema = v.pipe(
  v.partial(
    v.object({
      UnauthenticatedLogin: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that can be set to allow or disallow guest-level authorization into your Amplify app.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
  ),
)

export type UpdateBackendAuthIdentityPoolConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthIdentityPoolConfigSchema
>

export const UpdateBackendAuthForgotPasswordConfigSchema = v.pipe(
  v.partial(
    v.object({
      DeliveryMethod: v.intersect([
        DeliveryMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users that want to recover their password.',
          ),
        ),
      ]),
      EmailSettings: v.intersect([
        EmailSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
          ),
        ),
      ]),
      SmsSettings: v.intersect([
        SmsSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an Amplify app user forgets their password.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  ),
)

export type UpdateBackendAuthForgotPasswordConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthForgotPasswordConfigSchema
>

export const UpdateBackendAuthMFAConfigSchema = v.pipe(
  v.partial(
    v.object({
      MFAMode: v.intersect([
        MFAModeSchema,
        v.pipe(v.any(), v.description('The MFA mode for the backend of your Amplify project.')),
      ]),
      Settings: v.intersect([
        SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings of your MFA configuration for the backend of your Amplify project.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Updates the multi-factor authentication (MFA) configuration for the backend of your Amplify project.',
  ),
)

export type UpdateBackendAuthMFAConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthMFAConfigSchema
>

export const UpdateBackendAuthOAuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      DomainPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Cognito domain prefix used to create a hosted UI for authentication.',
          ),
        ),
      ]),
      OAuthGrantType: v.intersect([
        OAuthGrantTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OAuth grant type to allow app users to authenticate from your Amplify app.',
          ),
        ),
      ]),
      OAuthScopes: v.intersect([
        ListOfOAuthScopesElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of OAuth-related flows that can allow users to authenticate from your Amplify app.',
          ),
        ),
      ]),
      RedirectSignInURIs: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('Redirect URLs that OAuth uses when a user signs in to an Amplify app.'),
        ),
      ]),
      RedirectSignOutURIs: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('Redirect URLs that OAuth uses when a user signs out of an Amplify app.'),
        ),
      ]),
      SocialProviderSettings: v.intersect([
        SocialProviderSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes third-party social federation configurations for allowing your users to sign in with OAuth.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The OAuth configurations for authenticating users into your Amplify app.'),
)

export type UpdateBackendAuthOAuthConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthOAuthConfigSchema
>

export const UpdateBackendAuthPasswordPolicyConfigSchema = v.pipe(
  v.partial(
    v.object({
      AdditionalConstraints: v.intersect([
        ListOfAdditionalConstraintsElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes additional constraints on password requirements to sign in to the auth resource, configured as a part of your Amplify project.',
          ),
        ),
      ]),
      MinimumLength: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the minimum length of the password required to sign in to the auth resource, configured as a part of your Amplify project.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the password policy for your Amazon Cognito user pool configured as a part of your Amplify project.',
  ),
)

export type UpdateBackendAuthPasswordPolicyConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthPasswordPolicyConfigSchema
>

export const UpdateBackendAuthVerificationMessageConfigSchema = v.pipe(
  v.object({
    DeliveryMethod: v.intersect([
      DeliveryMethodSchema,
      v.pipe(v.any(), v.description('The type of verification message to send.')),
    ]),
    EmailSettings: v.optional(
      v.intersect([
        EmailSettingsSchema,
        v.pipe(v.any(), v.description('The settings for the email message.')),
      ]),
    ),
    SmsSettings: v.optional(
      v.intersect([
        SmsSettingsSchema,
        v.pipe(v.any(), v.description('The settings for the SMS message.')),
      ]),
    ),
  }),
  v.description(
    'Updates the configuration of the email or SMS message for the auth resource configured for your Amplify project.',
  ),
)

export type UpdateBackendAuthVerificationMessageConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthVerificationMessageConfigSchema
>

export const UpdateBackendAuthUserPoolConfigSchema = v.pipe(
  v.partial(
    v.object({
      ForgotPassword: v.intersect([
        UpdateBackendAuthForgotPasswordConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> Describes the forgot password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
      Mfa: v.intersect([
        UpdateBackendAuthMFAConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
          ),
        ),
      ]),
      OAuth: v.intersect([
        UpdateBackendAuthOAuthConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
      PasswordPolicy: v.intersect([
        UpdateBackendAuthPasswordPolicyConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
      VerificationMessage: v.intersect([
        UpdateBackendAuthVerificationMessageConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the Amazon Cognito user pool configuration for the authorization resource to be configured for your Amplify project on an update.',
  ),
)

export type UpdateBackendAuthUserPoolConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthUserPoolConfigSchema
>

export const LoginAuthConfigReqObjSchema = v.pipe(
  v.partial(
    v.object({
      AwsCognitoIdentityPoolId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
          ),
        ),
      ]),
      AwsCognitoRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The AWS Region for the Amplify Admin UI login.')),
      ]),
      AwsUserPoolsId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
          ),
        ),
      ]),
      AwsUserPoolsWebClientId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The web client ID for the Amazon Cognito user pools.')),
      ]),
    }),
  ),
  v.description('The request object for this operation.'),
)

export type LoginAuthConfigReqObjSchema = v.InferOutput<typeof LoginAuthConfigReqObjSchema>

export const UpdateBackendConfigResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendManagerAppId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The app ID for the backend manager.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    LoginAuthConfig: v.intersect([
      LoginAuthConfigReqObjSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the Amazon Cognito configurations for the Admin UI auth resource to log in with.',
        ),
      ),
    ]),
  }),
)

export type UpdateBackendConfigResponseSchema = v.InferOutput<
  typeof UpdateBackendConfigResponseSchema
>

export const UpdateBackendJobResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    CreateTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time when the job was created.')),
    ]),
    Error: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Operation: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the operation.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
    UpdateTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time when the job was last updated.')),
    ]),
  }),
)

export type UpdateBackendJobResponseSchema = v.InferOutput<typeof UpdateBackendJobResponseSchema>

export const UpdateBackendStorageResponseSchema = v.partial(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The current status of the request.')),
    ]),
  }),
)

export type UpdateBackendStorageResponseSchema = v.InferOutput<
  typeof UpdateBackendStorageResponseSchema
>

export const CloneBackendRequestSchema = v.pipe(
  v.object({
    TargetEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the destination backend environment to be created.'),
      ),
    ]),
  }),
  v.description('The request body for CloneBackend.'),
)

export type CloneBackendRequestSchema = v.InferOutput<typeof CloneBackendRequestSchema>

export const CreateBackendAPIRequestSchema = v.pipe(
  v.object({
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    ResourceConfig: v.intersect([
      BackendAPIResourceConfigSchema,
      v.pipe(v.any(), v.description('The resource configuration for this request.')),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for CreateBackendAPI.'),
)

export type CreateBackendAPIRequestSchema = v.InferOutput<typeof CreateBackendAPIRequestSchema>

export const CreateBackendAuthRequestSchema = v.pipe(
  v.object({
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    ResourceConfig: v.intersect([
      CreateBackendAuthResourceConfigSchema,
      v.pipe(v.any(), v.description('The resource configuration for this request object.')),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for CreateBackendAuth.'),
)

export type CreateBackendAuthRequestSchema = v.InferOutput<typeof CreateBackendAuthRequestSchema>

export const CreateBackendConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      BackendManagerAppId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The app ID for the backend manager.')),
      ]),
    }),
  ),
  v.description('The request body for CreateBackendConfig.'),
)

export type CreateBackendConfigRequestSchema = v.InferOutput<
  typeof CreateBackendConfigRequestSchema
>

export const ResourceConfigSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Defines the resource configuration for the data model in your Amplify project.'),
)

export type ResourceConfigSchema = v.InferOutput<typeof ResourceConfigSchema>

export const CreateBackendRequestSchema = v.pipe(
  v.object({
    AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
    AppName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the app.'))]),
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    ResourceConfig: v.optional(
      v.intersect([
        ResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for creating a backend.')),
      ]),
    ),
    ResourceName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the resource.'))]),
    ),
  }),
  v.description('The request body for CreateBackend.'),
)

export type CreateBackendRequestSchema = v.InferOutput<typeof CreateBackendRequestSchema>

export const CreateBackendStorageResourceConfigSchema = v.pipe(
  v.object({
    BucketName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the S3 bucket.'))]),
    ),
    Permissions: v.intersect([
      BackendStoragePermissionsSchema,
      v.pipe(v.any(), v.description('The authorization configuration for the storage S3 bucket.')),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the storage service.')),
    ]),
  }),
  v.description('The resource configuration for creating backend storage.'),
)

export type CreateBackendStorageResourceConfigSchema = v.InferOutput<
  typeof CreateBackendStorageResourceConfigSchema
>

export const CreateBackendStorageRequestSchema = v.pipe(
  v.object({
    BackendEnvironmentName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the backend environment.')),
    ]),
    ResourceConfig: v.intersect([
      CreateBackendStorageResourceConfigSchema,
      v.pipe(v.any(), v.description('The resource configuration for creating backend storage.')),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the storage resource.')),
    ]),
  }),
  v.description('The request body for CreateBackendStorage.'),
)

export type CreateBackendStorageRequestSchema = v.InferOutput<
  typeof CreateBackendStorageRequestSchema
>

export const CreateTokenRequestSchema = v.partial(v.object({}))

export type CreateTokenRequestSchema = v.InferOutput<typeof CreateTokenRequestSchema>

export const DeleteBackendAPIRequestSchema = v.pipe(
  v.object({
    ResourceConfig: v.optional(
      v.intersect([
        BackendAPIResourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the resource configuration for the data model in your Amplify project.',
          ),
        ),
      ]),
    ),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for DeleteBackendAPI.'),
)

export type DeleteBackendAPIRequestSchema = v.InferOutput<typeof DeleteBackendAPIRequestSchema>

export const DeleteBackendAuthRequestSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for DeleteBackendAuth.'),
)

export type DeleteBackendAuthRequestSchema = v.InferOutput<typeof DeleteBackendAuthRequestSchema>

export const DeleteBackendRequestSchema = v.partial(v.object({}))

export type DeleteBackendRequestSchema = v.InferOutput<typeof DeleteBackendRequestSchema>

export const DeleteBackendStorageRequestSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the storage resource.')),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the storage service.')),
    ]),
  }),
  v.description('The request body for DeleteBackendStorage.'),
)

export type DeleteBackendStorageRequestSchema = v.InferOutput<
  typeof DeleteBackendStorageRequestSchema
>

export const DeleteTokenRequestSchema = v.partial(v.object({}))

export type DeleteTokenRequestSchema = v.InferOutput<typeof DeleteTokenRequestSchema>

export const GenerateBackendAPIModelsRequestSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for GenerateBackendAPIModels.'),
)

export type GenerateBackendAPIModelsRequestSchema = v.InferOutput<
  typeof GenerateBackendAPIModelsRequestSchema
>

export const GetBackendAPIModelsRequestSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for GetBackendAPIModels.'),
)

export type GetBackendAPIModelsRequestSchema = v.InferOutput<
  typeof GetBackendAPIModelsRequestSchema
>

export const GetBackendAPIRequestSchema = v.pipe(
  v.object({
    ResourceConfig: v.optional(
      v.intersect([
        BackendAPIResourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the resource configuration for the data model in your Amplify project.',
          ),
        ),
      ]),
    ),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for GetBackendAPI.'),
)

export type GetBackendAPIRequestSchema = v.InferOutput<typeof GetBackendAPIRequestSchema>

export const GetBackendAuthRequestSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for GetBackendAuth.'),
)

export type GetBackendAuthRequestSchema = v.InferOutput<typeof GetBackendAuthRequestSchema>

export const GetBackendJobRequestSchema = v.partial(v.object({}))

export type GetBackendJobRequestSchema = v.InferOutput<typeof GetBackendJobRequestSchema>

export const GetBackendRequestSchema = v.pipe(
  v.partial(
    v.object({
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
    }),
  ),
  v.description('The request body for GetBackend.'),
)

export type GetBackendRequestSchema = v.InferOutput<typeof GetBackendRequestSchema>

export const GetBackendStorageRequestSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the storage resource.')),
    ]),
  }),
  v.description('The request body for GetBackendStorage.'),
)

export type GetBackendStorageRequestSchema = v.InferOutput<typeof GetBackendStorageRequestSchema>

export const GetTokenRequestSchema = v.partial(v.object({}))

export type GetTokenRequestSchema = v.InferOutput<typeof GetTokenRequestSchema>

export const ImportBackendAuthRequestSchema = v.pipe(
  v.object({
    IdentityPoolId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
      ]),
    ),
    NativeClientId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Cognito native client.')),
    ]),
    UserPoolId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Cognito user pool.')),
    ]),
    WebClientId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Cognito web client.')),
    ]),
  }),
  v.description('The request body for ImportBackendAuth.'),
)

export type ImportBackendAuthRequestSchema = v.InferOutput<typeof ImportBackendAuthRequestSchema>

export const ImportBackendStorageRequestSchema = v.pipe(
  v.object({
    BucketName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the S3 bucket.'))]),
    ),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the storage service.')),
    ]),
  }),
  v.description('The request body for ImportBackendStorage.'),
)

export type ImportBackendStorageRequestSchema = v.InferOutput<
  typeof ImportBackendStorageRequestSchema
>

export const IntegerMin1Max25Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25))

export type IntegerMin1Max25Schema = v.InferOutput<typeof IntegerMin1Max25Schema>

export const ListBackendJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      MaxResults: v.intersect([
        IntegerMin1Max25Schema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results that you want in the response.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of response objects to include only those with the specified operation name.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of response objects to include only those with the specified status.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The request body for ListBackendJobs.'),
)

export type ListBackendJobsRequestSchema = v.InferOutput<typeof ListBackendJobsRequestSchema>

export const ListS3BucketsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
    }),
  ),
  v.description('The request body for S3Buckets.'),
)

export type ListS3BucketsRequestSchema = v.InferOutput<typeof ListS3BucketsRequestSchema>

export const RemoveAllBackendsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CleanAmplifyApp: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Cleans up the Amplify Console app if this value is set to true.'),
        ),
      ]),
    }),
  ),
  v.description('The request body for RemoveAllBackends.'),
)

export type RemoveAllBackendsRequestSchema = v.InferOutput<typeof RemoveAllBackendsRequestSchema>

export const RemoveBackendConfigRequestSchema = v.partial(v.object({}))

export type RemoveBackendConfigRequestSchema = v.InferOutput<
  typeof RemoveBackendConfigRequestSchema
>

export const UpdateBackendAPIRequestSchema = v.pipe(
  v.object({
    ResourceConfig: v.optional(
      v.intersect([
        BackendAPIResourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the resource configuration for the data model in your Amplify project.',
          ),
        ),
      ]),
    ),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for UpdateBackendAPI.'),
)

export type UpdateBackendAPIRequestSchema = v.InferOutput<typeof UpdateBackendAPIRequestSchema>

export const UpdateBackendAuthResourceConfigSchema = v.pipe(
  v.object({
    AuthResources: v.intersect([
      AuthResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the service name to use when configuring an authentication resource in your Amplify project.',
        ),
      ),
    ]),
    IdentityPoolConfigs: v.optional(
      v.intersect([
        UpdateBackendAuthIdentityPoolConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
          ),
        ),
      ]),
    ),
    Service: v.intersect([
      ServiceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the service name to use when configuring an authentication resource in your Amplify project.',
        ),
      ),
    ]),
    UserPoolConfigs: v.intersect([
      UpdateBackendAuthUserPoolConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
        ),
      ),
    ]),
  }),
  v.description(
    'Defines the resource configuration when updating an authentication resource in your Amplify project.',
  ),
)

export type UpdateBackendAuthResourceConfigSchema = v.InferOutput<
  typeof UpdateBackendAuthResourceConfigSchema
>

export const UpdateBackendAuthRequestSchema = v.pipe(
  v.object({
    ResourceConfig: v.intersect([
      UpdateBackendAuthResourceConfigSchema,
      v.pipe(v.any(), v.description('The resource configuration for this request object.')),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of this resource.')),
    ]),
  }),
  v.description('The request body for UpdateBackendAuth.'),
)

export type UpdateBackendAuthRequestSchema = v.InferOutput<typeof UpdateBackendAuthRequestSchema>

export const UpdateBackendConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      LoginAuthConfig: v.intersect([
        LoginAuthConfigReqObjSchema,
        v.pipe(
          v.any(),
          v.description('Describes the Amazon Cognito configuration for Admin UI access.'),
        ),
      ]),
    }),
  ),
  v.description('The request body for UpdateBackendConfig.'),
)

export type UpdateBackendConfigRequestSchema = v.InferOutput<
  typeof UpdateBackendConfigRequestSchema
>

export const UpdateBackendJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      Operation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of response objects to include only those with the specified operation name.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of response objects to include only those with the specified status.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The request body for GetBackendJob.'),
)

export type UpdateBackendJobRequestSchema = v.InferOutput<typeof UpdateBackendJobRequestSchema>

export const UpdateBackendStorageResourceConfigSchema = v.pipe(
  v.object({
    Permissions: v.intersect([
      BackendStoragePermissionsSchema,
      v.pipe(v.any(), v.description('The authorization configuration for the storage S3 bucket.')),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the storage service.')),
    ]),
  }),
  v.description('The resource configuration for updating backend storage.'),
)

export type UpdateBackendStorageResourceConfigSchema = v.InferOutput<
  typeof UpdateBackendStorageResourceConfigSchema
>

export const UpdateBackendStorageRequestSchema = v.pipe(
  v.object({
    ResourceConfig: v.intersect([
      UpdateBackendStorageResourceConfigSchema,
      v.pipe(v.any(), v.description('The resource configuration for updating backend storage.')),
    ]),
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the storage resource.')),
    ]),
  }),
  v.description('The request body for UpdateBackendStorage.'),
)

export type UpdateBackendStorageRequestSchema = v.InferOutput<
  typeof UpdateBackendStorageRequestSchema
>
