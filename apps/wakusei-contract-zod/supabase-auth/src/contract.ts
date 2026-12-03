import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        grant_type: z.enum(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
        refresh_token: z.string().exactOptional(),
        password: z.string().exactOptional(),
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        id_token: z.string().exactOptional(),
        access_token: z
          .string()
          .meta({
            description:
              'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
          })
          .exactOptional(),
        nonce: z.string().exactOptional(),
        provider: z.enum(['google', 'apple', 'azure', 'facebook', 'keycloak']).exactOptional(),
        client_id: z.string().exactOptional(),
        issuer: z
          .string()
          .meta({
            description:
              'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
          })
          .exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
        auth_code: z.uuid().exactOptional(),
        code_verifier: z.string().exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
          })
          .exactOptional(),
        signature: z
          .string()
          .meta({
            description:
              'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
          })
          .exactOptional(),
        chain: z
          .enum(['solana', 'ethereum'])
          .meta({
            description: 'What blockchain is the Web3 message and signature for.',
            examples: ['solana'],
          })
          .exactOptional(),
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
    .input(z.object({ scope: z.enum(['global', 'local', 'others']).exactOptional() })),
  getVerify: oc
    .route({
      method: 'GET',
      path: '/verify',
      tags: ['auth'],
      summary:
        'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
    })
    .input(
      z.object({
        token: z.string(),
        type: z.enum(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
        redirect_to: z.url().exactOptional(),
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
      z.object({
        type: z
          .enum([
            'signup',
            'recovery',
            'invite',
            'magiclink',
            'email_change',
            'sms',
            'phone_change',
          ])
          .exactOptional(),
        token: z.string().exactOptional(),
        token_hash: z
          .string()
          .meta({
            description:
              'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
          })
          .exactOptional(),
        email: z
          .email()
          .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
          .exactOptional(),
        redirect_to: z
          .url()
          .meta({
            description:
              '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
          })
          .exactOptional(),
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
      z.object({
        provider: z.string().regex(/^[a-zA-Z0-9]+$/),
        scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
        invite_token: z.string().exactOptional(),
        redirect_to: z.url().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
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
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
        password: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.xor([AccessTokenResponseSchemaSchema, UserSchemaSchema])),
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
      z.object({
        email: z.email(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        email: z
          .email()
          .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
          .exactOptional(),
        type: z.enum(['signup', 'email_change', 'sms', 'phone_change']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        message_id: z
          .string()
          .meta({
            description:
              'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
          })
          .exactOptional(),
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
      z.object({
        email: z.email(),
        data: z.object({}).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
        create_user: z.boolean().exactOptional(),
        data: z.object({}).exactOptional(),
        code_challenge_method: z.enum(['s256', 'plain']).exactOptional(),
        code_challenge: z.string().exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        message_id: z
          .string()
          .meta({
            description:
              'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
          })
          .exactOptional(),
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
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        password: z.string().exactOptional(),
        nonce: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        app_metadata: z.object({}).exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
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
      z.object({
        provider: z.string().regex(/^[a-zA-Z0-9]+$/),
        scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
        redirect_to: z.url().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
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
    .input(z.object({ identityId: z.uuid() }))
    .output(z.object({})),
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
      z.array(
        z.object({
          client: z
            .object({
              id: z.uuid().meta({ description: 'Unique client identifier' }).exactOptional(),
              name: z
                .string()
                .meta({ description: 'Human-readable name of the client application' })
                .exactOptional(),
              uri: z
                .url()
                .meta({ description: "URL of the client application's homepage" })
                .exactOptional(),
              logo_uri: z
                .url()
                .meta({ description: "URL of the client application's logo" })
                .exactOptional(),
            })
            .meta({ description: 'OAuth client details' })
            .exactOptional(),
          scopes: z
            .array(z.string())
            .meta({ description: 'List of scopes granted to this client' })
            .exactOptional(),
          granted_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp when grant was authorized' })
            .exactOptional(),
        }),
      ),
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
    .input(z.object({ client_id: z.uuid() })),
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
    .output(z.object({})),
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
      z.object({
        factor_type: z.enum(['totp', 'phone', 'webauthn']),
        friendly_name: z.string().exactOptional(),
        issuer: z.url().exactOptional(),
        phone: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().exactOptional(),
        type: z.enum(['totp', 'phone', 'webauthn']).exactOptional(),
        totp: z
          .object({
            qr_code: z.string().exactOptional(),
            secret: z.string().exactOptional(),
            uri: z.string().exactOptional(),
          })
          .exactOptional(),
        phone: z.string().exactOptional(),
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
    .input(z.object({ factorId: z.uuid(), channel: z.enum(['sms', 'whatsapp']).exactOptional() }))
    .output(z.xor([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema])),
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
      z.object({
        factorId: z.uuid(),
        challenge_id: z.uuid(),
        code: z.string().exactOptional(),
        webauthn: z
          .object({
            type: z.enum(['create', 'request']).meta({ description: 'Type of WebAuthn operation' }),
            credential_response: z
              .object({})
              .meta({ description: 'WebAuthn credential response from the client' }),
          })
          .exactOptional(),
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
    .input(z.object({ factorId: z.uuid() }))
    .output(
      z.object({
        id: z
          .uuid()
          .meta({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] })
          .exactOptional(),
      }),
    ),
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
      z.object({
        friendly_name: z
          .string()
          .meta({
            description:
              "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
          })
          .exactOptional(),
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
    .output(
      z.object({
        id: z
          .uuid()
          .meta({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] })
          .exactOptional(),
      }),
    ),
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
      z.object({
        code: z
          .string()
          .meta({
            description:
              'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
            examples: ['K4M9-X7QP-2AB8-HT3Z'],
          }),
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
      z.object({
        domain: z
          .hostname()
          .meta({ description: 'Email address domain used to identify the SSO provider.' })
          .exactOptional(),
        provider_id: z
          .uuid()
          .meta({ examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] })
          .exactOptional(),
        redirect_to: z.url().exactOptional(),
        skip_http_redirect: z
          .boolean()
          .meta({
            description:
              'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
          })
          .exactOptional(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.object({ url: z.url().exactOptional() })),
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
    .input(z.object({ download: z.stringbool().exactOptional() })),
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
      z.object({
        RelayState: z
          .union([
            z
              .url()
              .meta({
                description:
                  'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              }),
            z
              .uuid()
              .meta({
                description:
                  'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              }),
          ])
          .exactOptional(),
        SAMLArt: z.string().exactOptional(),
        SAMLResponse: z.string().exactOptional(),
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
    .input(z.object({ email: z.string(), data: z.object({}).exactOptional() }))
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
      z.object({
        type: z.enum([
          'magiclink',
          'signup',
          'recovery',
          'email_change_current',
          'email_change_new',
        ]),
        email: z.email(),
        new_email: z.email().exactOptional(),
        password: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        redirect_to: z.url().exactOptional(),
      }),
    )
    .output(
      z.looseObject({
        action_link: z.url().exactOptional(),
        email_otp: z.string().exactOptional(),
        hashed_token: z.string().exactOptional(),
        verification_type: z.string().exactOptional(),
        redirect_to: z.url().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.uuid().exactOptional(),
          payload: z
            .object({
              actor_id: z.string().exactOptional(),
              actor_via_sso: z
                .boolean()
                .meta({
                  description:
                    'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
                })
                .exactOptional(),
              actor_username: z.string().exactOptional(),
              actor_name: z.string().exactOptional(),
              traits: z.object({}).exactOptional(),
              action: z
                .string()
                .meta({
                  description:
                    'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
                })
                .exactOptional(),
              log_type: z
                .string()
                .meta({
                  description:
                    'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
                })
                .exactOptional(),
            })
            .exactOptional(),
          created_at: z.iso.datetime({ offset: true }).exactOptional(),
          ip_address: z.string().exactOptional(),
        }),
      ),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        aud: z.string().meta({ deprecated: true }).exactOptional(),
        users: z.array(UserSchemaSchema).exactOptional(),
      }),
    ),
  getAdminUsersUserId: oc
    .route({
      method: 'GET',
      path: '/admin/users/{userId}',
      tags: ['admin'],
      summary: 'Fetch user account data for a user.',
      successDescription: "User's account data.",
    })
    .input(z.object({ userId: z.uuid() }))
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
      z.object({
        userId: z.uuid(),
        id: z.uuid().exactOptional(),
        aud: z.string().meta({ deprecated: true }).exactOptional(),
        role: z.string().exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
          })
          .exactOptional(),
        email_confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
        phone: z
          .string()
          .meta({
            description:
              "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
          })
          .exactOptional(),
        phone_confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
        confirmation_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
        confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
        recovery_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
        new_email: z.email().exactOptional(),
        email_change_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
        new_phone: z.string().exactOptional(),
        phone_change_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
        reauthentication_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
        last_sign_in_at: z.iso.datetime({ offset: true }).exactOptional(),
        app_metadata: z.object({}).exactOptional(),
        user_metadata: z.object({}).exactOptional(),
        factors: z.array(MFAFactorSchemaSchema).exactOptional(),
        identities: z.array(IdentitySchemaSchema).exactOptional(),
        banned_until: z.iso.datetime({ offset: true }).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
        deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
        is_anonymous: z.boolean().exactOptional(),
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
      z.object({
        userId: z.uuid(),
        should_soft_delete: z
          .boolean()
          .default(false)
          .meta({
            description: 'Soft delete the user instead of permanently deleting their account.',
          })
          .exactOptional(),
      }),
    )
    .output(z.strictObject({}).meta({ examples: [{}] })),
  getAdminUsersUserIdFactors: oc
    .route({
      method: 'GET',
      path: '/admin/users/{userId}/factors',
      tags: ['admin'],
      summary: 'List all of the MFA factors for a user.',
      successDescription: "User's MFA factors.",
    })
    .input(z.object({ userId: z.uuid() }))
    .output(z.array(MFAFactorSchemaSchema)),
  putAdminUsersUserIdFactorsFactorId: oc
    .route({
      method: 'PUT',
      path: '/admin/users/{userId}/factors/{factorId}',
      tags: ['admin'],
      summary: "Update a user's MFA factor.",
      successDescription: "User's MFA factor.",
    })
    .input(z.object({ userId: z.uuid(), factorId: z.uuid() }))
    .output(MFAFactorSchemaSchema),
  deleteAdminUsersUserIdFactorsFactorId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{userId}/factors/{factorId}',
      tags: ['admin'],
      summary: "Remove a user's MFA factor.",
      successDescription: "User's MFA factor.",
    })
    .input(z.object({ userId: z.uuid(), factorId: z.uuid() }))
    .output(MFAFactorSchemaSchema),
  getAdminSsoProviders: oc
    .route({
      method: 'GET',
      path: '/admin/sso/providers',
      tags: ['admin'],
      summary: 'Fetch a list of all registered SSO providers.',
      successDescription: 'A list of all providers.',
    })
    .output(z.object({ items: z.array(SSOProviderSchemaSchema).exactOptional() })),
  postAdminSsoProviders: oc
    .route({
      method: 'POST',
      path: '/admin/sso/providers',
      tags: ['admin'],
      summary: 'Register a new SSO provider.',
      successDescription: 'SSO provider was created.',
    })
    .input(
      z.object({
        type: z.literal('saml'),
        metadata_url: z.url().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        domains: z.array(z.hostname()).exactOptional(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
        dedicated_scope: z
          .boolean()
          .meta({
            description:
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
          })
          .exactOptional(),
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
    .input(z.object({ ssoProviderId: z.uuid() }))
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
      z.object({
        ssoProviderId: z.uuid(),
        metadata_url: z.url().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        domains: z.array(z.string().regex(/[a-z0-9-]+([.][a-z0-9-]+)*/)).exactOptional(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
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
    .input(z.object({ ssoProviderId: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    )
    .output(z.object({ clients: z.array(OAuthClientSchemaSchema).exactOptional() })),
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
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
        client_type: z
          .enum(['public', 'confidential'])
          .meta({
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client can use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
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
    .input(z.object({ client_id: z.string() }))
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
      z.object({
        client_id: z.string(),
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' })
          .exactOptional(),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client' })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({ description: 'OAuth grant types the client is authorized to use' })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
          })
          .exactOptional(),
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
    .input(z.object({ client_id: z.string() })),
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
    .input(z.object({ client_id: z.string() }))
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
    .input(z.object({ type: z.enum(['oauth2', 'oidc']).exactOptional() }))
    .output(z.object({ providers: z.array(CustomOAuthProviderSchemaSchema).exactOptional() })),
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
      z.object({
        provider_type: z.enum(['oauth2', 'oidc']).meta({ description: 'Type of OAuth provider' }),
        identifier: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .meta({
            description:
              "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
            examples: ['mycompany'],
          }),
        name: z
          .string()
          .meta({ description: 'Human-readable display name', examples: ['My Company SSO'] }),
        client_id: z.string().meta({ description: 'OAuth client ID from the provider' }),
        client_secret: z
          .string()
          .meta({
            description:
              "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
          })
          .exactOptional(),
        client_auth_method: z
          .enum(['client_secret', 'private_key_jwt'])
          .default('client_secret')
          .meta({
            description:
              "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
          })
          .exactOptional(),
        client_assertion_audience: z
          .string()
          .max(2048)
          .meta({
            description:
              "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
          })
          .exactOptional(),
        acceptable_client_ids: z
          .array(z.string())
          .meta({ description: 'Additional acceptable client IDs for token validation' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
            examples: [['email', 'profile']],
          })
          .exactOptional(),
        pkce_enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Enable PKCE (Proof Key for Code Exchange)' })
          .exactOptional(),
        attribute_mapping: z
          .any()
          .meta({
            description:
              'Map provider claims to user attributes (cannot map to protected system fields)',
            examples: [{ email: 'user_email', name: 'full_name' }],
          })
          .exactOptional(),
        custom_claims_allowlist: z
          .array(z.string())
          .meta({
            description:
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            examples: [['groups', 'org_id']],
          })
          .exactOptional(),
        authorization_params: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
            examples: [{ prompt: 'consent' }],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the provider is enabled' })
          .exactOptional(),
        email_optional: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether email is optional for users from this provider' })
          .exactOptional(),
        issuer: z
          .url()
          .meta({
            description: 'OIDC issuer URL (required for provider_type: oidc)',
            examples: ['https://accounts.google.com'],
          })
          .exactOptional(),
        discovery_url: z
          .url()
          .meta({
            description:
              'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
          })
          .exactOptional(),
        skip_nonce_check: z
          .boolean()
          .default(false)
          .meta({ description: 'Skip nonce validation for OIDC (not recommended for production)' })
          .exactOptional(),
        authorization_url: z
          .url()
          .meta({
            description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/authorize'],
          })
          .exactOptional(),
        token_url: z
          .url()
          .meta({
            description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/token'],
          })
          .exactOptional(),
        userinfo_url: z
          .url()
          .meta({
            description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/userinfo'],
          })
          .exactOptional(),
        jwks_uri: z
          .url()
          .meta({ description: 'JWKS URI for token validation (optional for OAuth2)' })
          .exactOptional(),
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
    .input(z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) }))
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
      z.object({
        identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/),
        name: z.string().meta({ description: 'Human-readable display name' }).exactOptional(),
        client_id: z.string().meta({ description: 'OAuth client ID' }).exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
          })
          .exactOptional(),
        client_auth_method: z
          .enum(['client_secret', 'private_key_jwt'])
          .meta({
            description:
              "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
          })
          .exactOptional(),
        client_assertion_audience: z
          .string()
          .max(2048)
          .meta({
            description:
              "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
          })
          .exactOptional(),
        acceptable_client_ids: z
          .array(z.string())
          .meta({ description: 'Additional acceptable client IDs' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({ description: 'OAuth scopes to request' })
          .exactOptional(),
        pkce_enabled: z.boolean().meta({ description: 'Enable PKCE' }).exactOptional(),
        attribute_mapping: z
          .any()
          .meta({ description: 'Map provider claims to user attributes' })
          .exactOptional(),
        custom_claims_allowlist: z
          .array(z.string())
          .meta({
            description:
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
          })
          .exactOptional(),
        authorization_params: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional authorization request parameters as string key-value pairs',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the provider is enabled' })
          .exactOptional(),
        email_optional: z
          .boolean()
          .meta({ description: 'Whether email is optional' })
          .exactOptional(),
        issuer: z
          .url()
          .meta({ description: 'OIDC issuer URL (for OIDC providers)' })
          .exactOptional(),
        discovery_url: z
          .url()
          .meta({ description: 'OIDC discovery URL (for OIDC providers)' })
          .exactOptional(),
        skip_nonce_check: z
          .boolean()
          .meta({ description: 'Skip nonce validation for OIDC' })
          .exactOptional(),
        authorization_url: z
          .url()
          .meta({ description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)' })
          .exactOptional(),
        token_url: z
          .url()
          .meta({ description: 'OAuth 2.0 token endpoint (for OAuth2 providers)' })
          .exactOptional(),
        userinfo_url: z
          .url()
          .meta({ description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)' })
          .exactOptional(),
        jwks_uri: z
          .url()
          .meta({ description: 'JWKS URI for token validation (for OAuth2 providers)' })
          .exactOptional(),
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
    .input(z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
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
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
        client_type: z
          .enum(['public', 'confidential'])
          .meta({
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client will use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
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
      z.object({
        access_token: z.string().meta({ description: 'The access token' }).exactOptional(),
        token_type: z
          .string()
          .meta({ description: 'Type of token issued', examples: ['Bearer'] })
          .exactOptional(),
        expires_in: z
          .int()
          .meta({ description: 'Lifetime in seconds of the access token' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: 'Refresh token (if applicable)' })
          .exactOptional(),
        scope: z.string().meta({ description: 'Authorized scopes' }).exactOptional(),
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
      z.object({
        response_type: z.literal('code'),
        client_id: z.string(),
        redirect_uri: z.url(),
        scope: z.string().exactOptional(),
        state: z.string().exactOptional(),
        code_challenge: z.string(),
        code_challenge_method: z.literal('S256'),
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
    .input(z.object({ authorization_id: z.string() }))
    .output(
      z.object({
        authorization_id: z.string().exactOptional(),
        redirect_uri: z.url().exactOptional(),
        client: z
          .object({
            id: z.uuid().exactOptional(),
            name: z.string().exactOptional(),
            uri: z.url().exactOptional(),
            logo_uri: z.url().exactOptional(),
          })
          .exactOptional(),
        user: z
          .object({ id: z.uuid().exactOptional(), email: z.email().exactOptional() })
          .exactOptional(),
        scope: z.string().exactOptional(),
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
      z.object({
        authorization_id: z.string(),
        action: z
          .enum(['approve', 'deny'])
          .meta({ description: 'Whether to approve or deny the authorization' }),
      }),
    )
    .output(z.object({ redirect_url: z.url().exactOptional() })),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['general'],
      summary: 'Service healthcheck.',
      description: 'Ping this endpoint to receive information about the health of the service.',
      successDescription: 'Service is healthy.\n',
    })
    .output(
      z.object({
        version: z
          .string()
          .meta({ examples: ['v2.40.1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GoTrue'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['GoTrue is a user registration and authentication API'] })
          .exactOptional(),
      }),
    ),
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
      z.object({
        disable_signup: z
          .boolean()
          .meta({
            description: 'Whether new accounts can be created. (Valid for all providers.)',
            examples: [false],
          })
          .exactOptional(),
        mailer_autoconfirm: z
          .boolean()
          .meta({
            description:
              'Whether new email addresses need to be confirmed before sign-in is possible.',
            examples: [false],
          })
          .exactOptional(),
        phone_autoconfirm: z
          .boolean()
          .meta({
            description:
              'Whether new phone numbers need to be confirmed before sign-in is possible.',
            examples: [false],
          })
          .exactOptional(),
        sms_provider: z
          .string()
          .meta({
            description: 'Which SMS provider is being used to send messages to phone numbers.',
            examples: ['twilio'],
          })
          .exactOptional(),
        saml_enabled: z
          .boolean()
          .meta({
            description: 'Whether SAML is enabled on this API server. Defaults to false.',
            examples: [true],
          })
          .exactOptional(),
        external: z
          .looseObject({})
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                !new RegExp('[a-zA-Z0-9]+').test(key) || z.boolean().safeParse(value).success,
            ),
          )
          .meta({
            description: 'Which external identity providers are enabled.',
            examples: [{ github: true, apple: true, email: true, phone: true }],
          })
          .exactOptional(),
      }),
    ),
}
