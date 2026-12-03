import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccessTokenResponseSchemaSchema,
  CustomOAuthProviderSchemaSchema,
  GoTrueSecuritySchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  OAuthClientSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  TOTPPhoneChallengeResponseSchema,
  UserSchemaSchema,
  WebAuthnChallengeResponseSchema,
} from './components'

export const contract = {
  postToken: oc
    .route({
      method: 'POST',
      path: '/token',
      tags: ['auth'],
      summary: 'Issues access and refresh tokens based on grant type.',
      successDescription: 'An access and refresh token have been successfully issued.\n',
    })
    .input(
      type({
        grant_type: type("'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3'"),
        'refresh_token?': type('string'),
        'password?': type('string'),
        'email?': type('string.email'),
        'phone?': type('string'),
        'id_token?': type('string'),
        'access_token?': type('string').describe(
          'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
        ),
        'nonce?': type('string'),
        'provider?': type("'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'"),
        'client_id?': type('string'),
        'issuer?': type('string').describe(
          'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
        ),
        'gotrue_meta_security?': GoTrueSecuritySchema,
        'auth_code?': type('string.uuid'),
        'code_verifier?': type('string'),
        'message?': type('string').describe(
          'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
        ),
        'signature?': type('string').describe(
          'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
        ),
        'chain?': type("'solana' | 'ethereum'").describe(
          'What blockchain is the Web3 message and signature for.',
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema),
  postLogout: oc
    .route({
      method: 'POST',
      path: '/logout',
      tags: ['auth'],
      summary: 'Logs out a user.',
      successStatus: 204,
      successDescription: 'No content returned on successful logout.',
    })
    .input(type({ 'scope?': type("'global' | 'local' | 'others'") })),
  getVerify: oc
    .route({
      method: 'GET',
      path: '/verify',
      tags: ['auth'],
      summary:
        'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
    })
    .input(
      type({
        token: type('string'),
        type: type("'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'"),
        'redirect_to?': type('string.url'),
      }),
    ),
  postVerify: oc
    .route({
      method: 'POST',
      path: '/verify',
      tags: ['auth'],
      summary: 'Authenticate by verifying the possession of a one-time token.',
      successDescription: 'An access and refresh token.',
    })
    .input(
      type({
        'type?':
          "'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'",
        'token?': 'string',
        'token_hash?': type('string').describe(
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
        ),
        'email?': type('string.email').describe(
          'Applicable only if `type` is with regards to an email address.\n',
        ),
        'phone?': type('string').describe(
          'Applicable only if `type` is with regards to an phone number.\n',
        ),
        'redirect_to?': type('string.url').describe(
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema),
  getAuthorize: oc
    .route({
      method: 'GET',
      path: '/authorize',
      tags: ['oauth-client'],
      summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
    })
    .input(
      type({
        provider: type('string').and(/^[a-zA-Z0-9]+$/),
        scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
        'invite_token?': type('string'),
        'redirect_to?': type('string.url'),
        'code_challenge_method?': type("'plain' | 's256'"),
      }),
    ),
  postSignup: oc
    .route({
      method: 'POST',
      path: '/signup',
      tags: ['auth'],
      summary: 'Signs a user up.',
      description: 'Creates a new user.\n',
      successDescription:
        'A user already exists and is not confirmed (in which case a user object is returned). A user did not exist and is signed up. If email or phone confirmation is enabled, returns a user object. If confirmation is disabled, returns an access token and refresh token response.\n',
    })
    .input(
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'channel?': "'sms' | 'whatsapp'",
        'password?': 'string',
        'data?': type({}),
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 's256'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type(AccessTokenResponseSchemaSchema).or(UserSchemaSchema)),
  postRecover: oc
    .route({
      method: 'POST',
      path: '/recover',
      tags: ['auth'],
      summary: 'Request password recovery.',
      description: 'Users that have forgotten their password can have it reset with this API.\n',
      successDescription:
        'A recovery email has been sent to the address. An empty JSON object is returned. To obfuscate whether such an email address already exists in the system this response is sent regardless whether the address exists or not.',
    })
    .input(
      type({
        email: 'string.email',
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 's256'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type({})),
  postResend: oc
    .route({
      method: 'POST',
      path: '/resend',
      tags: ['auth'],
      summary: 'Resends a one-time password (OTP) through email or SMS.',
      description:
        'Allows a user to resend an existing signup, sms, email_change or phone_change OTP.\n',
      successDescription:
        'A One-Time Password was sent to the email or phone. To obfuscate whether such an address or number already exists in the system this response is sent in both cases.',
    })
    .input(
      type({
        'email?': type('string.email').describe(
          'Applicable only if `type` is with regards to an email address.\n',
        ),
        'phone?': type('string').describe(
          'Applicable only if `type` is with regards to an phone number.\n',
        ),
        'type?': "'signup' | 'email_change' | 'sms' | 'phone_change'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(
      type({
        'message_id?': type('string').describe(
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        ),
      }),
    ),
  postMagiclink: oc
    .route({
      method: 'POST',
      path: '/magiclink',
      tags: ['auth'],
      summary: 'Authenticate a user by sending them a magic link.',
      description:
        'A magic link is a special type of URL that includes a One-Time Password. When a user visits this link in a browser they are immediately authenticated.\n',
      successDescription:
        'A recovery email has been sent to the address. An empty JSON object is returned. To obfuscate whether such an email address already exists in the system this response is sent regardless whether the address exists or not.',
    })
    .input(
      type({
        email: 'string.email',
        'data?': type({}),
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type({})),
  postOtp: oc
    .route({
      method: 'POST',
      path: '/otp',
      tags: ['auth'],
      summary: 'Authenticate a user by sending them a One-Time Password over email or SMS.',
      successDescription:
        'A One-Time Password was sent to the email or phone. To obfuscate whether such an address or number already exists in the system this response is sent in both cases.',
    })
    .input(
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'channel?': "'sms' | 'whatsapp'",
        'create_user?': 'boolean',
        'data?': type({}),
        'code_challenge_method?': "'s256' | 'plain'",
        'code_challenge?': 'string',
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(
      type({
        'message_id?': type('string').describe(
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        ),
      }),
    ),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      summary: 'Fetch the latest user account information.',
      successDescription: "User's account information.",
    })
    .output(UserSchemaSchema),
  putUser: oc
    .route({
      method: 'PUT',
      path: '/user',
      tags: ['user'],
      summary: 'Update certain properties of the current user account.',
      successDescription: "User's updated account information.",
    })
    .input(
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'password?': 'string',
        'nonce?': 'string',
        'data?': type({}),
        'app_metadata?': type({}),
        'channel?': "'sms' | 'whatsapp'",
      }),
    )
    .output(UserSchemaSchema),
  getUserIdentitiesAuthorize: oc
    .route({
      method: 'GET',
      path: '/user/identities/authorize',
      tags: ['user'],
      summary:
        'Links an OAuth identity to an existing user. Redirects to an external OAuth provider.',
    })
    .input(
      type({
        provider: type('string').and(/^[a-zA-Z0-9]+$/),
        scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
        'redirect_to?': type('string.url'),
        'code_challenge_method?': type("'plain' | 's256'"),
      }),
    ),
  deleteUserIdentitiesIdentityId: oc
    .route({
      method: 'DELETE',
      path: '/user/identities/{identityId}',
      tags: ['user'],
      summary: 'Unlinks an identity from the current user.',
      successDescription: "User's account data.",
    })
    .input(type({ identityId: type('string.uuid') }))
    .output(type({})),
  getUserOauthGrants: oc
    .route({
      method: 'GET',
      path: '/user/oauth/grants',
      tags: ['user', 'oauth-server'],
      summary: 'List OAuth grants',
      description:
        'Retrieves a list of all OAuth grants that the authenticated user has authorized. Only available when OAuth server is enabled.\n',
      successDescription: "List of user's OAuth grants",
    })
    .output(
      type(
        type({
          'client?': type({
            'id?': type('string.uuid').describe('Unique client identifier'),
            'name?': type('string').describe('Human-readable name of the client application'),
            'uri?': type('string.url').describe("URL of the client application's homepage"),
            'logo_uri?': type('string.url').describe("URL of the client application's logo"),
          }).describe('OAuth client details'),
          'scopes?': type('string[]').describe('List of scopes granted to this client'),
          'granted_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when grant was authorized'),
        }),
      ).array(),
    ),
  deleteUserOauthGrants: oc
    .route({
      method: 'DELETE',
      path: '/user/oauth/grants',
      tags: ['user', 'oauth-server'],
      summary: 'Revoke OAuth grant',
      description:
        "Revokes the user's OAuth grant for a specific client. This will: - Mark the consent as revoked - Delete all active sessions associated with this OAuth client - Invalidate all refresh tokens for those sessions\nOnly available when OAuth server is enabled.\n",
      successStatus: 204,
      successDescription: 'Grant successfully revoked',
    })
    .input(type({ client_id: type('string.uuid') })),
  postReauthenticate: oc
    .route({
      method: 'POST',
      path: '/reauthenticate',
      tags: ['user'],
      summary:
        'Reauthenticates the possession of an email or phone number for the purpose of password change.',
      description:
        "For a password to be changed on a user account, the user's email or phone number needs to be confirmed before they are allowed to set a new password. This requirement is configurable. This API sends a confirmation email or SMS message. A nonce in this message can be provided in `PUT /user` to change the password on the account.\n",
      successDescription: "A One-Time Password was sent to the user's email or phone.",
    })
    .output(type({})),
  postFactors: oc
    .route({
      method: 'POST',
      path: '/factors',
      tags: ['user'],
      summary: 'Begin enrolling a new factor for MFA.',
      description:
        'Starts enrollment of a `totp`, `phone` or `webauthn` factor. Recovery codes are not enrolled through this endpoint; use `POST /factors/recovery-codes` instead.\n',
      successDescription:
        "A new factor was created in the unverified state. Call `POST /factors/{factorId}/verify' to verify it.\n",
    })
    .input(
      type({
        factor_type: "'totp' | 'phone' | 'webauthn'",
        'friendly_name?': 'string',
        'issuer?': 'string.url',
        'phone?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'string',
        'type?': "'totp' | 'phone' | 'webauthn'",
        'totp?': type({ 'qr_code?': 'string', 'secret?': 'string', 'uri?': 'string' }),
        'phone?': 'string',
      }),
    ),
  postFactorsFactorIdChallenge: oc
    .route({
      method: 'POST',
      path: '/factors/{factorId}/challenge',
      tags: ['user'],
      summary: 'Create a new challenge for a MFA factor.',
      successDescription:
        'A new challenge was generated for the factor. Use `POST /factors/{factorId}/verify` to verify the challenge.\n',
    })
    .input(type({ factorId: type('string.uuid'), 'channel?': type("'sms' | 'whatsapp'") }))
    .output(type(TOTPPhoneChallengeResponseSchema).or(WebAuthnChallengeResponseSchema)),
  postFactorsFactorIdVerify: oc
    .route({
      method: 'POST',
      path: '/factors/{factorId}/verify',
      tags: ['user'],
      summary: 'Verify a challenge on a factor.',
      successDescription:
        'This challenge has been verified. Client libraries should replace their stored access and refresh tokens with the ones provided in this response. These new credentials have an increased Authenticator Assurance Level (AAL).\n',
    })
    .input(
      type({
        factorId: type('string.uuid'),
        challenge_id: type('string.uuid'),
        'code?': type('string'),
        'webauthn?': type({
          type: type("'create' | 'request'").describe('Type of WebAuthn operation'),
          credential_response: type({}).describe('WebAuthn credential response from the client'),
        }),
      }),
    )
    .output(AccessTokenResponseSchemaSchema),
  deleteFactorsFactorId: oc
    .route({
      method: 'DELETE',
      path: '/factors/{factorId}',
      tags: ['user'],
      summary: 'Remove a MFA factor from a user.',
      successDescription:
        "This MFA factor is removed (unenrolled) and cannot be used for increasing the AAL level of user's sessions. Client libraries should use the `POST /token?grant_type=refresh_token` endpoint to get a new access and refresh token with a decreased AAL.\n",
    })
    .input(type({ factorId: type('string.uuid') }))
    .output(type({ 'id?': 'string.uuid' })),
  getFactorsRecoveryCodes: oc
    .route({
      method: 'GET',
      path: '/factors/recovery-codes',
      tags: ['user'],
      summary: "Get the status of the user's MFA recovery codes.",
      description:
        'Returns the recovery-code factor ID together with the total number of codes and how many are still unused. Code values are never returned after generation. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
      successDescription: "The user's recovery-code status.",
    })
    .output(MFARecoveryCodesStatusSchemaSchema),
  postFactorsRecoveryCodes: oc
    .route({
      method: 'POST',
      path: '/factors/recovery-codes',
      tags: ['user'],
      summary: "Generate the user's one-time set of MFA recovery codes.",
      description:
        "Creates a verified `recovery_code` factor together with a set of single-use codes. The plaintext codes are returned exactly once, in canonical form. Requires an AAL2 session and at least one other verified factor, because recovery codes can never be the user's only second factor. Use `POST /factors/recovery-codes/regenerate` to rotate an existing set.\n",
      successDescription:
        'Recovery codes were generated. Show the `codes` to the user now; they cannot be retrieved again.\n',
    })
    .input(
      type({
        'friendly_name?': type('string').describe(
          "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
        ),
      }),
    )
    .output(MFARecoveryCodesSchemaSchema),
  deleteFactorsRecoveryCodes: oc
    .route({
      method: 'DELETE',
      path: '/factors/recovery-codes',
      tags: ['user'],
      summary: "Revoke the user's MFA recovery codes.",
      description:
        'Removes the recovery-code factor and all of its codes. Sessions that reached AAL2 with a recovery code are downgraded to AAL1. Requires an AAL2 session. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
      successDescription: 'The recovery-code factor was removed.',
    })
    .output(type({ 'id?': 'string.uuid' })),
  postFactorsRecoveryCodesVerify: oc
    .route({
      method: 'POST',
      path: '/factors/recovery-codes/verify',
      tags: ['user'],
      summary: 'Verify a recovery code and upgrade the session to AAL2.',
      description:
        'Redeems one single-use recovery code from an AAL1 session. The submitted code is normalized before comparison: whitespace and `-` separators are removed and letters are lowercased, so `K4M9-X7QP-2AB8-HT3Z` and `k4m9x7qp2ab8ht3z` are equivalent. A matched code is consumed and cannot be used again.\n',
      successDescription:
        'The recovery code was accepted and consumed. These new credentials have an increased Authenticator Assurance Level (AAL) and an `amr` claim that includes `mfa/recovery_code`.\n',
    })
    .input(
      type({
        code: type('string').describe(
          'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema),
  postFactorsRecoveryCodesRegenerate: oc
    .route({
      method: 'POST',
      path: '/factors/recovery-codes/regenerate',
      tags: ['user'],
      summary: "Replace the user's MFA recovery codes with a new set.",
      description:
        'Atomically invalidates all existing codes, issues a fresh set and clears any active verification lockout. The new plaintext codes are returned exactly once. Requires an AAL2 session.\n',
      successDescription:
        'Recovery codes were regenerated. Show the `codes` to the user now; they cannot be retrieved again and the previous codes no longer work.\n',
    })
    .output(MFARecoveryCodesSchemaSchema),
  getCallback: oc.route({
    method: 'GET',
    path: '/callback',
    tags: ['oauth-client'],
    summary: 'Redirects OAuth flow errors to the frontend app.',
    description:
      'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
  }),
  postCallback: oc.route({
    method: 'POST',
    path: '/callback',
    tags: ['oauth-client'],
    summary: 'Redirects OAuth flow errors to the frontend app.',
    description:
      'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
    successStatus: 201,
  }),
  postSso: oc
    .route({
      method: 'POST',
      path: '/sso',
      tags: ['sso'],
      summary: 'Initiate a Single-Sign On flow.',
      successDescription:
        'Returned only when `skip_http_redirect` is `true` and the SSO provider could be identified from the `provider_id` or `domain`. Client libraries should use the returned URL to redirect or open a browser.\n',
    })
    .input(
      type({
        'domain?': type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('Email address domain used to identify the SSO provider.'),
        'provider_id?': 'string.uuid',
        'redirect_to?': 'string.url',
        'skip_http_redirect?': type('boolean').describe(
          'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
        ),
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 's256'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type({ 'url?': 'string.url' })),
  getSamlMetadata: oc
    .route({
      method: 'GET',
      path: '/saml/metadata',
      tags: ['saml'],
      summary: 'Returns the SAML 2.0 Metadata XML.',
      description:
        'The metadata XML can be downloaded or used for the SAML 2.0 Metadata URL discovery mechanism. This URL is the SAML 2.0 EntityID of the Service Provider implemented by this server.\n',
      successDescription:
        'A valid SAML 2.0 Metadata XML document. Should be cached according to the `Cache-Control` header and/or caching data specified in the document itself.\n',
    })
    .input(
      type({
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postSamlAcs: oc
    .route({
      method: 'POST',
      path: '/saml/acs',
      tags: ['saml'],
      summary: 'SAML 2.0 Assertion Consumer Service (ACS) endpoint.',
      description:
        'Implements the SAML 2.0 Assertion Consumer Service (ACS) endpoint supporting the POST and Artifact bindings.\n',
      successStatus: 201,
    })
    .input(
      type({
        'RelayState?': type(
          type('string.url').describe(
            'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
          ),
        ).or(
          type('string.uuid').describe(
            'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
          ),
        ),
        'SAMLArt?': type('string'),
        'SAMLResponse?': type('string'),
      }),
    ),
  postInvite: oc
    .route({
      method: 'POST',
      path: '/invite',
      tags: ['admin'],
      summary: 'Invite a user by email.',
      description:
        'Sends an invitation email which contains a link that allows the user to sign-in.\n',
      successDescription: 'An invitation has been sent to the user.',
    })
    .input(type({ email: 'string', 'data?': type({}) }))
    .output(UserSchemaSchema),
  postAdminGenerateLink: oc
    .route({
      method: 'POST',
      path: '/admin/generate_link',
      tags: ['admin'],
      summary: 'Generate a link to send in an email message.',
      successDescription: 'User profile and generated link information.',
    })
    .input(
      type({
        type: "'magiclink' | 'signup' | 'recovery' | 'email_change_current' | 'email_change_new'",
        email: 'string.email',
        'new_email?': 'string.email',
        'password?': 'string',
        'data?': type({}),
        'redirect_to?': 'string.url',
      }),
    )
    .output(
      type({
        'action_link?': 'string.url',
        'email_otp?': 'string',
        'hashed_token?': 'string',
        'verification_type?': 'string',
        'redirect_to?': 'string.url',
        '+': 'delete',
      }),
    ),
  getAdminAudit: oc
    .route({
      method: 'GET',
      path: '/admin/audit',
      tags: ['admin'],
      summary: 'Fetch audit log events.',
      successDescription: 'List of audit logs.',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type(
        type({
          'id?': 'string.uuid',
          'payload?': type({
            'actor_id?': 'string',
            'actor_via_sso?': type('boolean').describe(
              'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
            ),
            'actor_username?': 'string',
            'actor_name?': 'string',
            'traits?': type({}),
            'action?': type('string').describe(
              'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
            ),
            'log_type?': type('string').describe(
              'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
            ),
          }),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'ip_address?': 'string',
        }),
      ).array(),
    ),
  getAdminUsers: oc
    .route({
      method: 'GET',
      path: '/admin/users',
      tags: ['admin'],
      summary: 'Fetch a listing of users.',
      successDescription: 'A page of users.',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'aud?': 'string', 'users?': type(UserSchemaSchema).array() })),
  getAdminUsersUserId: oc
    .route({
      method: 'GET',
      path: '/admin/users/{userId}',
      tags: ['admin'],
      summary: 'Fetch user account data for a user.',
      successDescription: "User's account data.",
    })
    .input(type({ userId: type('string.uuid') }))
    .output(UserSchemaSchema),
  putAdminUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/admin/users/{userId}',
      tags: ['admin'],
      summary: "Update user's account data.",
      successDescription: "User's account data was updated.",
    })
    .input(
      type({
        userId: type('string.uuid'),
        'id?': type('string.uuid'),
        'aud?': type('string'),
        'role?': type('string'),
        'email?': type('string').describe(
          "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
        ),
        'email_confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'phone?': type('string').describe(
          "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
        ),
        'phone_confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'confirmation_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'recovery_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'new_email?': type('string.email'),
        'email_change_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'new_phone?': type('string'),
        'phone_change_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reauthentication_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_sign_in_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'app_metadata?': type({}),
        'user_metadata?': type({}),
        'factors?': type(MFAFactorSchemaSchema).array(),
        'identities?': type(IdentitySchemaSchema).array(),
        'banned_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deleted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_anonymous?': type('boolean'),
      }),
    )
    .output(UserSchemaSchema),
  deleteAdminUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{userId}',
      tags: ['admin'],
      summary: 'Delete a user.',
      successDescription:
        'Empty JSON object. No user data is returned after hard or soft deletion.',
    })
    .input(
      type({
        userId: type('string.uuid'),
        'should_soft_delete?': type('boolean').describe(
          'Soft delete the user instead of permanently deleting their account.',
        ),
      }),
    )
    .output(type({ '+': 'reject' })),
  getAdminUsersUserIdFactors: oc
    .route({
      method: 'GET',
      path: '/admin/users/{userId}/factors',
      tags: ['admin'],
      summary: 'List all of the MFA factors for a user.',
      successDescription: "User's MFA factors.",
    })
    .input(type({ userId: type('string.uuid') }))
    .output(type(MFAFactorSchemaSchema).array()),
  putAdminUsersUserIdFactorsFactorId: oc
    .route({
      method: 'PUT',
      path: '/admin/users/{userId}/factors/{factorId}',
      tags: ['admin'],
      summary: "Update a user's MFA factor.",
      successDescription: "User's MFA factor.",
    })
    .input(type({ userId: type('string.uuid'), factorId: type('string.uuid') }))
    .output(MFAFactorSchemaSchema),
  deleteAdminUsersUserIdFactorsFactorId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{userId}/factors/{factorId}',
      tags: ['admin'],
      summary: "Remove a user's MFA factor.",
      successDescription: "User's MFA factor.",
    })
    .input(type({ userId: type('string.uuid'), factorId: type('string.uuid') }))
    .output(MFAFactorSchemaSchema),
  getAdminSsoProviders: oc
    .route({
      method: 'GET',
      path: '/admin/sso/providers',
      tags: ['admin'],
      summary: 'Fetch a list of all registered SSO providers.',
      successDescription: 'A list of all providers.',
    })
    .output(type({ 'items?': type(SSOProviderSchemaSchema).array() })),
  postAdminSsoProviders: oc
    .route({
      method: 'POST',
      path: '/admin/sso/providers',
      tags: ['admin'],
      summary: 'Register a new SSO provider.',
      successDescription: 'SSO provider was created.',
    })
    .input(
      type({
        type: "'saml'",
        'metadata_url?': 'string.url',
        'metadata_xml?': 'string',
        'domains?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ).array(),
        'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
        'dedicated_scope?': type('boolean').describe(
          "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        ),
      }),
    )
    .output(SSOProviderSchemaSchema),
  getAdminSsoProvidersSsoProviderId: oc
    .route({
      method: 'GET',
      path: '/admin/sso/providers/{ssoProviderId}',
      tags: ['admin'],
      summary: 'Fetch SSO provider details.',
      successDescription: 'SSO provider exists with these details.',
    })
    .input(type({ ssoProviderId: type('string.uuid') }))
    .output(SSOProviderSchemaSchema),
  putAdminSsoProvidersSsoProviderId: oc
    .route({
      method: 'PUT',
      path: '/admin/sso/providers/{ssoProviderId}',
      tags: ['admin'],
      summary: 'Update details about a SSO provider.',
      description:
        'You can only update only one of `metadata_url` or `metadata_xml` at once. The SAML Metadata represented by these updates must advertize the same Identity Provider EntityID. Do not include the `domains` or `attribute_mapping` property to keep the existing database values. `dedicated_scope` cannot be changed once the provider is created, and this request fails if it is included.\n',
      successDescription: 'SSO provider details were updated.',
    })
    .input(
      type({
        ssoProviderId: type('string.uuid'),
        'metadata_url?': type('string.url'),
        'metadata_xml?': type('string'),
        'domains?': type(type('string').and(/[a-z0-9-]+([.][a-z0-9-]+)*/)).array(),
        'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
      }),
    )
    .output(SSOProviderSchemaSchema),
  deleteAdminSsoProvidersSsoProviderId: oc
    .route({
      method: 'DELETE',
      path: '/admin/sso/providers/{ssoProviderId}',
      tags: ['admin'],
      summary: 'Remove an SSO provider.',
      successDescription: 'SSO provider was removed.',
    })
    .input(type({ ssoProviderId: type('string.uuid') }))
    .output(SSOProviderSchemaSchema),
  getAdminOauthClients: oc
    .route({
      method: 'GET',
      path: '/admin/oauth/clients',
      tags: ['admin', 'oauth-server'],
      summary: 'List OAuth clients (admin)',
      description:
        'Retrieves a list of all registered OAuth clients. Only available when OAuth server is enabled.\n',
      successDescription: 'List of OAuth clients',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'clients?': type(OAuthClientSchemaSchema).array() })),
  postAdminOauthClients: oc
    .route({
      method: 'POST',
      path: '/admin/oauth/clients',
      tags: ['admin', 'oauth-server'],
      summary: 'Register OAuth client (admin)',
      description:
        'Manually register a new OAuth client (admin endpoint). Only available when OAuth server is enabled.\n',
      successStatus: 201,
      successDescription: 'OAuth client created',
    })
    .input(
      type({
        client_name: type('string').describe('Human-readable name of the client application'),
        'client_uri?': type('string.url').describe("URL of the client application's homepage"),
        'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        redirect_uris: type('string.url[]').describe(
          'Array of redirect URIs used by the client (maximum 10)',
        ),
        'client_type?': type("'public' | 'confidential'").describe(
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        ),
        'token_endpoint_auth_method?': type(
          "'none' | 'client_secret_basic' | 'client_secret_post'",
        ).describe(
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        ),
        'grant_types?': type("'authorization_code' | 'refresh_token'")
          .array()
          .describe('OAuth grant types the client will use (defaults to both if not specified)'),
        'response_types?': type("'code'[]").describe('OAuth response types the client can use'),
        'scope?': type('string').describe('Space-separated list of scope values'),
      }),
    )
    .output(OAuthClientSchemaSchema),
  getAdminOauthClientsClientId: oc
    .route({
      method: 'GET',
      path: '/admin/oauth/clients/{client_id}',
      tags: ['admin', 'oauth-server'],
      summary: 'Get OAuth client details (admin)',
      description:
        'Retrieves details of a specific OAuth client. Only available when OAuth server is enabled.\n',
      successDescription: 'OAuth client details',
    })
    .input(type({ client_id: type('string') }))
    .output(OAuthClientSchemaSchema),
  putAdminOauthClientsClientId: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth/clients/{client_id}',
      tags: ['admin', 'oauth-server'],
      summary: 'Update OAuth client (admin)',
      description:
        'Updates an existing OAuth client registration. Only the provided fields will be updated. Only available when OAuth server is enabled.\n',
      successDescription: 'OAuth client updated successfully',
    })
    .input(
      type({
        client_id: type('string'),
        'client_name?': type('string').describe('Human-readable name of the client application'),
        'client_uri?': type('string.url').describe("URL of the client application's homepage"),
        'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        'redirect_uris?': type('string.url[]').describe(
          'Array of redirect URIs used by the client',
        ),
        'grant_types?': type("'authorization_code' | 'refresh_token'")
          .array()
          .describe('OAuth grant types the client is authorized to use'),
        'token_endpoint_auth_method?': type(
          "'none' | 'client_secret_basic' | 'client_secret_post'",
        ).describe(
          "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
        ),
      }),
    )
    .output(OAuthClientSchemaSchema),
  deleteAdminOauthClientsClientId: oc
    .route({
      method: 'DELETE',
      path: '/admin/oauth/clients/{client_id}',
      tags: ['admin', 'oauth-server'],
      summary: 'Delete OAuth client (admin)',
      description:
        'Removes an OAuth client registration. Only available when OAuth server is enabled.\n',
      successStatus: 204,
      successDescription: 'OAuth client deleted',
    })
    .input(type({ client_id: type('string') })),
  postAdminOauthClientsClientIdRegenerateSecret: oc
    .route({
      method: 'POST',
      path: '/admin/oauth/clients/{client_id}/regenerate_secret',
      tags: ['admin', 'oauth-server'],
      summary: 'Regenerate OAuth client secret (admin)',
      description:
        'Regenerates the client secret for a confidential OAuth client. Only available when OAuth server is enabled. This endpoint can only be used for confidential clients, not public clients.\n',
      successDescription: 'OAuth client secret regenerated successfully',
    })
    .input(type({ client_id: type('string') }))
    .output(OAuthClientSchemaSchema),
  getAdminCustomProviders: oc
    .route({
      method: 'GET',
      path: '/admin/custom-providers',
      tags: ['admin', 'oauth-client'],
      summary: 'List all custom OIDC/OAuth providers',
      description:
        'Retrieves a list of all custom OAuth 2.0 and OIDC provider configurations. Optionally filter by provider type. Only available when custom OIDC/OAuth providers are enabled (set `GOTRUE_CUSTOM_OAUTH_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      successDescription: 'List of custom OIDC/OAuth providers',
    })
    .input(type({ 'type?': type("'oauth2' | 'oidc'") }))
    .output(type({ 'providers?': type(CustomOAuthProviderSchemaSchema).array() })),
  postAdminCustomProviders: oc
    .route({
      method: 'POST',
      path: '/admin/custom-providers',
      tags: ['admin', 'oauth-client'],
      summary: 'Create a new custom OIDC/OAuth provider',
      description:
        "Creates a new custom OAuth 2.0 or OIDC provider configuration. Required fields differ based on provider_type. Only available when custom OIDC/OAuth providers are enabled. For OIDC providers, the server fetches and validates the OpenID Connect discovery document from the issuer's well-known endpoint (or the provided discovery_url) at creation time. This ensures the issuer is reachable and correctly configured before the provider is stored.\n",
      successStatus: 201,
      successDescription: 'Custom OIDC/OAuth provider created successfully',
    })
    .input(
      type({
        provider_type: type("'oauth2' | 'oidc'").describe('Type of OAuth provider'),
        identifier: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .describe(
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          ),
        name: type('string').describe('Human-readable display name'),
        client_id: type('string').describe('OAuth client ID from the provider'),
        'client_secret?': type('string').describe(
          "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
        ),
        'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
          "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
        ),
        'client_assertion_audience?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
          ),
        'acceptable_client_ids?': type('string[]').describe(
          'Additional acceptable client IDs for token validation',
        ),
        'scopes?': type('string[]').describe(
          "OAuth scopes to request (OIDC providers will automatically include 'openid')",
        ),
        'pkce_enabled?': type('boolean').describe('Enable PKCE (Proof Key for Code Exchange)'),
        'attribute_mapping?': type('unknown').describe(
          'Map provider claims to user attributes (cannot map to protected system fields)',
        ),
        'custom_claims_allowlist?': type('string[]').describe(
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
        'authorization_params?': type({ '[string]': 'string' }).describe(
          'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
        ),
        'enabled?': type('boolean').describe('Whether the provider is enabled'),
        'email_optional?': type('boolean').describe(
          'Whether email is optional for users from this provider',
        ),
        'issuer?': type('string.url').describe(
          'OIDC issuer URL (required for provider_type: oidc)',
        ),
        'discovery_url?': type('string.url').describe(
          'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
        ),
        'skip_nonce_check?': type('boolean').describe(
          'Skip nonce validation for OIDC (not recommended for production)',
        ),
        'authorization_url?': type('string.url').describe(
          'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
        ),
        'token_url?': type('string.url').describe(
          'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
        ),
        'userinfo_url?': type('string.url').describe(
          'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
        ),
        'jwks_uri?': type('string.url').describe(
          'JWKS URI for token validation (optional for OAuth2)',
        ),
      }),
    )
    .output(CustomOAuthProviderSchemaSchema),
  getAdminCustomProvidersIdentifier: oc
    .route({
      method: 'GET',
      path: '/admin/custom-providers/{identifier}',
      tags: ['admin', 'oauth-client'],
      summary: 'Get custom OIDC/OAuth provider details',
      description:
        'Retrieves details of a specific custom OIDC/OAuth provider. Only available when custom OIDC/OAuth providers are enabled.\n',
      successDescription: 'Custom OIDC/OAuth provider details',
    })
    .input(type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) }))
    .output(CustomOAuthProviderSchemaSchema),
  putAdminCustomProvidersIdentifier: oc
    .route({
      method: 'PUT',
      path: '/admin/custom-providers/{identifier}',
      tags: ['admin', 'oauth-client'],
      summary: 'Update custom OIDC/OAuth provider',
      description:
        'Updates an existing custom OIDC/OAuth provider. All fields are optional. Only provided fields will be updated. Only available when custom OIDC/OAuth providers are enabled. When `issuer` or `discovery_url` is changed on an OIDC provider, the server re-fetches and validates the discovery document before persisting.\n',
      successDescription: 'Custom OIDC/OAuth provider updated successfully',
    })
    .input(
      type({
        identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/),
        'name?': type('string').describe('Human-readable display name'),
        'client_id?': type('string').describe('OAuth client ID'),
        'client_secret?': type('string').describe(
          "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
        ),
        'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
          "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
        ),
        'client_assertion_audience?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
          ),
        'acceptable_client_ids?': type('string[]').describe('Additional acceptable client IDs'),
        'scopes?': type('string[]').describe('OAuth scopes to request'),
        'pkce_enabled?': type('boolean').describe('Enable PKCE'),
        'attribute_mapping?': type('unknown').describe('Map provider claims to user attributes'),
        'custom_claims_allowlist?': type('string[]').describe(
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
        'authorization_params?': type({ '[string]': 'string' }).describe(
          'Additional authorization request parameters as string key-value pairs',
        ),
        'enabled?': type('boolean').describe('Whether the provider is enabled'),
        'email_optional?': type('boolean').describe('Whether email is optional'),
        'issuer?': type('string.url').describe('OIDC issuer URL (for OIDC providers)'),
        'discovery_url?': type('string.url').describe('OIDC discovery URL (for OIDC providers)'),
        'skip_nonce_check?': type('boolean').describe('Skip nonce validation for OIDC'),
        'authorization_url?': type('string.url').describe(
          'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
        ),
        'token_url?': type('string.url').describe(
          'OAuth 2.0 token endpoint (for OAuth2 providers)',
        ),
        'userinfo_url?': type('string.url').describe(
          'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
        ),
        'jwks_uri?': type('string.url').describe(
          'JWKS URI for token validation (for OAuth2 providers)',
        ),
      }),
    )
    .output(CustomOAuthProviderSchemaSchema),
  deleteAdminCustomProvidersIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/admin/custom-providers/{identifier}',
      tags: ['admin', 'oauth-client'],
      summary: 'Delete custom OIDC/OAuth provider',
      description:
        'Permanently removes a custom OIDC/OAuth provider configuration. Only available when custom OIDC/OAuth providers are enabled.\n',
      successStatus: 204,
      successDescription: 'Custom OIDC/OAuth provider deleted successfully (no content)',
    })
    .input(type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })),
  postOauthClientsRegister: oc
    .route({
      method: 'POST',
      path: '/oauth/clients/register',
      tags: ['oauth-server'],
      summary: 'Register a new OAuth client dynamically (public endpoint).',
      description:
        'Allows applications to register as OAuth clients with this server dynamically. This follows the OAuth 2.0 Dynamic Client Registration Protocol. Only available when OAuth server is enabled and dynamic registration is allowed (set `GOTRUE_OAUTH_SERVER_ENABLED=true` and `GOTRUE_OAUTH_SERVER_ALLOW_DYNAMIC_REGISTRATION=true` for self-hosted or enable both settings in Supabase Dashboard).\n',
      successStatus: 201,
      successDescription: 'OAuth client registered successfully',
    })
    .input(
      type({
        client_name: type('string').describe('Human-readable name of the client application'),
        'client_uri?': type('string.url').describe("URL of the client application's homepage"),
        'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        redirect_uris: type('string.url[]').describe(
          'Array of redirect URIs used by the client (maximum 10)',
        ),
        'client_type?': type("'public' | 'confidential'").describe(
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        ),
        'token_endpoint_auth_method?': type(
          "'none' | 'client_secret_basic' | 'client_secret_post'",
        ).describe(
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        ),
        'grant_types?': type("'authorization_code' | 'refresh_token'")
          .array()
          .describe('OAuth grant types the client will use (defaults to both if not specified)'),
        'response_types?': type("'code'[]").describe('OAuth response types the client will use'),
        'scope?': type('string').describe('Space-separated list of scope values'),
      }),
    )
    .output(OAuthClientSchemaSchema),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      tags: ['oauth-server'],
      summary: 'OAuth 2.1 Token endpoint',
      description:
        'Issues access tokens in exchange for authorization codes or refresh tokens. Supports authorization_code and refresh_token grant types. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      successDescription: 'Access token issued successfully',
    })
    .output(
      type({
        'access_token?': type('string').describe('The access token'),
        'token_type?': type('string').describe('Type of token issued'),
        'expires_in?': type('number.integer').describe('Lifetime in seconds of the access token'),
        'refresh_token?': type('string').describe('Refresh token (if applicable)'),
        'scope?': type('string').describe('Authorized scopes'),
      }),
    ),
  getOauthAuthorize: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize',
      tags: ['oauth-server'],
      summary: 'OAuth 2.1 Authorization endpoint',
      description:
        'Initiates the OAuth authorization code flow. Redirects users to login and authorize the requesting application. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
    })
    .input(
      type({
        response_type: type("'code'"),
        client_id: type('string'),
        redirect_uri: type('string.url'),
        'scope?': type('string'),
        'state?': type('string'),
        code_challenge: type('string'),
        code_challenge_method: type("'S256'"),
      }),
    ),
  getOauthAuthorizationsAuthorizationId: oc
    .route({
      method: 'GET',
      path: '/oauth/authorizations/{authorization_id}',
      tags: ['oauth-server'],
      summary: 'Get OAuth authorization details',
      description:
        'Retrieves details about a pending OAuth authorization request. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      successDescription: 'Authorization details',
    })
    .input(type({ authorization_id: type('string') }))
    .output(
      type({
        'authorization_id?': 'string',
        'redirect_uri?': 'string.url',
        'client?': type({
          'id?': 'string.uuid',
          'name?': 'string',
          'uri?': 'string.url',
          'logo_uri?': 'string.url',
        }),
        'user?': type({ 'id?': 'string.uuid', 'email?': 'string.email' }),
        'scope?': 'string',
      }),
    ),
  postOauthAuthorizationsAuthorizationIdConsent: oc
    .route({
      method: 'POST',
      path: '/oauth/authorizations/{authorization_id}/consent',
      tags: ['oauth-server'],
      summary: 'Approve or deny OAuth authorization',
      description:
        'User approves or denies authorization to the OAuth client. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      successDescription: 'Authorization consent processed',
    })
    .input(
      type({
        authorization_id: type('string'),
        action: type("'approve' | 'deny'").describe('Whether to approve or deny the authorization'),
      }),
    )
    .output(type({ 'redirect_url?': 'string.url' })),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['general'],
      summary: 'Service healthcheck.',
      description: 'Ping this endpoint to receive information about the health of the service.',
      successDescription: 'Service is healthy.\n',
    })
    .output(type({ 'version?': 'string', 'name?': 'string', 'description?': 'string' })),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['general'],
      summary: 'Retrieve some of the public settings of the server.',
      description:
        'Use this endpoint to configure parts of any authentication UIs depending on the configured settings.\n',
      successDescription: 'Currently applicable settings of the server.\n',
    })
    .output(
      type({
        'disable_signup?': type('boolean').describe(
          'Whether new accounts can be created. (Valid for all providers.)',
        ),
        'mailer_autoconfirm?': type('boolean').describe(
          'Whether new email addresses need to be confirmed before sign-in is possible.',
        ),
        'phone_autoconfirm?': type('boolean').describe(
          'Whether new phone numbers need to be confirmed before sign-in is possible.',
        ),
        'sms_provider?': type('string').describe(
          'Which SMS provider is being used to send messages to phone numbers.',
        ),
        'saml_enabled?': type('boolean').describe(
          'Whether SAML is enabled on this API server. Defaults to false.',
        ),
        'external?': type({})
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                !new RegExp('[a-zA-Z0-9]+').test(key) || type('boolean').allows(value),
            ),
          )
          .describe('Which external identity providers are enabled.'),
      }),
    ),
}
