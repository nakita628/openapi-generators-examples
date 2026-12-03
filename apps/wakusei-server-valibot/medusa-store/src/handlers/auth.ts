import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthCallbackResponseSchema,
  AuthProvidersListResponseSchema,
  AuthResponseSchema,
  AuthStoreSessionResponseSchema,
} from '../components'

export const postAuthCustomerEmailpassVerificationConfirm = os
  .route({
    method: 'POST',
    path: '/auth/customer/emailpass/verification/confirm',
    tags: ['Auth'],
    summary: "Verify the Customer's Email",
    description:
      "Verifies the customer's email using a token that is typically sent to their email address. This is used to confirm the customer's email during registration or authentication when [email verification is required](https://docs.medusajs.com/resources/commerce-modules/auth/auth-providers/emailpass). You can listen to the `auth.verification_requested` event in a subscriber and send an email to the customer with the verification token.",
  })
  .input(
    v.pipe(
      v.object({
        token: v.pipe(
          v.string(),
          v.description("The verification token sent to the customer's email address."),
        ),
      }),
      v.description("The details required to verify the customer's email."),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthCustomerProviders = os
  .route({
    method: 'GET',
    path: '/auth/customer/providers',
    tags: ['Auth'],
    summary: 'List Auth Providers for Customers',
    description:
      'Retrieve a list of auth providers for the customer actor type. This is useful to show the authentication option for the available providers.',
  })
  .output(AuthProvidersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthCustomerAuthProvider = os
  .route({
    method: 'POST',
    path: '/auth/customer/{auth_provider}',
    tags: ['Auth'],
    summary: 'Authenticate Customer',
    description:
      'Authenticate a customer and receive the JWT token to be used in the header of subsequent requests.\n\nWhen used with a third-party provider, such as Google, the request returns a `location` property. You redirect to the specified URL in your storefront to continue authentication with the third-party service.\n',
  })
  .input(v.object({ auth_provider: v.pipe(v.string(), v.metadata({ examples: ['emailpass'] })) }))
  .output(v.union([AuthResponseSchema, AuthCallbackResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthCustomerAuthProviderCallback = os
  .route({
    method: 'POST',
    path: '/auth/customer/{auth_provider}/callback',
    tags: ['Auth'],
    summary: 'Validate Authentication Callback',
    description:
      "This API route is used by your storefront or frontend application when a third-party provider redirects to it after authentication. It validates the authentication with the third-party provider and, if successful, returns an authentication token. All query parameters received from the third-party provider, such as `code`, `state`, and `error`, must be passed as query parameters to this route.\nYou can decode the JWT token using libraries like [react-jwt](https://www.npmjs.com/package/react-jwt) in the storefront. If the decoded data doesn't  have an `actor_id` property, then you must register the customer using the Create Customer API route passing the token in the request's Authorization header.\n",
  })
  .input(v.object({ auth_provider: v.pipe(v.string(), v.metadata({ examples: ['google'] })) }))
  .output(AuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthCustomerAuthProviderRegister = os
  .route({
    method: 'POST',
    path: '/auth/customer/{auth_provider}/register',
    tags: ['Auth'],
    summary: 'Retrieve Registration JWT Token',
    description:
      "This API route retrieves a registration JWT token of a customer that hasn't been registered yet. The token is used in the header of requests that create a customer.",
  })
  .input(v.object({ auth_provider: v.pipe(v.string(), v.metadata({ examples: ['emailpass'] })) }))
  .output(AuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthCustomerAuthProviderResetPassword = os
  .route({
    method: 'POST',
    path: '/auth/customer/{auth_provider}/reset-password',
    tags: ['Auth'],
    summary: 'Generate Reset Password Token for Customer',
    description:
      "Generate a reset password token for a customer. This API route doesn't reset the customer password or send them the reset instructions in a notification.\n\nInstead, This API route emits the `auth.password_reset` event, passing it the token as a payload. You can listen to that event in a subscriber as explained in [this guide](https://docs.medusajs.com/resources/commerce-modules/auth/reset-password), then send the customer a notification. The notification is sent using a [Notification Module Provider](https://docs.medusajs.com/resources/infrastructure-modules/notification), and it should have a URL that accepts a `token` query parameter, allowing the customer to reset their password from the storefront.\n\n\n Use the generated token to update the customer's password using the [Reset Password API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerupdate).\n",
    successStatus: 201,
  })
  .input(
    v.object({
      auth_provider: v.pipe(v.string(), v.metadata({ examples: ['emailpass'] })),
      identifier: v.pipe(
        v.string(),
        v.description(
          "The customer's identifier for the selected auth provider. For example, for the `emailpass` auth provider, the value is the customer's email.",
        ),
        v.metadata({ examples: ['customer@gmail.com'] }),
      ),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Optional metadata to include with the reset password token generation request.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthCustomerAuthProviderUpdate = os
  .route({
    method: 'POST',
    path: '/auth/customer/{auth_provider}/update',
    tags: ['Auth'],
    summary: "Reset a Customer's Password",
    description:
      "Reset a customer's password using a reset-password token generated with the [Generate Reset Password Token API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerresetpassword). You pass the token as a bearer token in the request's Authorization header.",
  })
  .input(v.object({ auth_provider: v.pipe(v.string(), v.metadata({ examples: ['emailpass'] })) }))
  .output(
    v.pipe(
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the password was reset successfully.')),
      }),
      v.description("Details on the reset password's status."),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthMfaChallengesIdVerify = os
  .route({
    method: 'POST',
    path: '/auth/mfa/challenges/{id}/verify',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'Verify a Multi-Factor Authentication (MFA) Challenge',
    description:
      'Verify a multi-factor authentication (MFA) challenge issued during login. On success, this\ncompletes the authentication flow and returns a JWT token that can be used to authenticate\nsubsequent requests.\n',
  })
  .input(
    v.object({
      id: v.string(),
      method: v.pipe(
        v.string(),
        v.description(
          'The MFA method used to verify the challenge (for example, `totp` or `recovery-code`).',
        ),
      ),
      code: v.pipe(
        v.string(),
        v.description('The verification code generated by the chosen MFA method.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthMfaFactors = os
  .route({
    method: 'GET',
    path: '/auth/mfa/factors',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'List Multifactor Authentication (MFA) Factors',
    description:
      'Retrieve the list of multi-factor authentication (MFA) factors registered for the authenticated user,\nincluding both pending (not yet verified) and enabled factors.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthMfaFactors = os
  .route({
    method: 'POST',
    path: '/auth/mfa/factors',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'Start Multi-Factor Authentication (MFA) Factor Enrollment',
    description:
      'Start the enrollment of a new multi-factor authentication (MFA) factor for the authenticated\nuser. The response contains the factor along with provider-specific setup data (such as a\nsecret and an `otpauth_url` for TOTP) that can be used to display a QR code. The factor must\nthen be verified via the verify endpoint before it can be used.\n',
  })
  .input(
    v.pipe(
      v.object({
        provider: v.pipe(
          v.string(),
          v.description(
            'The ID of the MFA provider to enroll the factor with (for example, `totp`).',
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A human-readable label to identify the factor (for example, the name of the authenticator app or device).',
            ),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The issuer name shown in authenticator apps for this factor. Defaults to the application name when omitted.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional provider-specific data to associate with the factor.'),
          ),
        ),
      }),
      v.description('The details of the MFA factor to enroll.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthMfaFactorsId = os
  .route({
    method: 'DELETE',
    path: '/auth/mfa/factors/{id}',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'Disable a Multi-Factor Authentication (MFA) Factor',
    description:
      'Disable a multi-factor authentication (MFA) factor for the authenticated user. Once disabled,\nthe factor can no longer be used to verify MFA challenges. When disabling a recovery-code\nfactor, a valid recovery code must be provided in the request body.\n',
  })
  .input(
    v.object({
      id: v.string(),
      method: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The MFA method used to authorize disabling the factor (for example, `recovery-code`).',
          ),
        ),
      ),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The verification code associated with the provided `method`, used to confirm the disable action.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthMfaFactorsIdVerify = os
  .route({
    method: 'POST',
    path: '/auth/mfa/factors/{id}/verify',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'Verify and Enable a Multi-Factor Authentication (MFA) Factor',
    description:
      'Verify a pending multi-factor authentication (MFA) factor by submitting a code generated from\nit. A successful verification enables the factor, after which it can be used to verify MFA\nchallenges during login.\n',
  })
  .input(
    v.object({
      id: v.string(),
      code: v.pipe(
        v.string(),
        v.description(
          'The verification code generated by the MFA factor (for example, the current TOTP code from the authenticator app).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthMfaRecoveryCodes = os
  .route({
    method: 'POST',
    path: '/auth/mfa/recovery-codes',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'Generate Multi-Factor Authentication (MFA) Recovery Codes',
    description:
      'Generate a new set of single-use recovery codes for the authenticated user. Recovery codes can\nbe used to verify MFA challenges when the user does not have access to their primary MFA\nfactor. Generating new codes replaces any previously issued codes, so they should be stored in\na safe place. At least one enabled MFA factor is required to generate recovery codes.\n',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          count: v.pipe(
            v.number(),
            v.description(
              "The number of recovery codes to generate. Must be between 1 and 50. Defaults to the provider's configured value when omitted.",
            ),
          ),
        }),
      ),
      v.description('The options to use when generating recovery codes.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthSession = os
  .route({
    method: 'POST',
    path: '/auth/session',
    tags: ['Auth'],
    summary: 'Set Authentication Session',
    description:
      'Set the cookie session ID of a customer. The customer must be previously authenticated with the `/auth/customer/{provider}` API route first, as the JWT token is required in the header of the request.',
  })
  .output(AuthStoreSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthSession = os
  .route({
    method: 'DELETE',
    path: '/auth/session',
    tags: ['Auth'],
    summary: 'Delete Authentication Session',
    description: 'Deletes the cookie session ID previously set for authentication.',
  })
  .output(
    v.pipe(
      v.object({
        success: v.pipe(
          v.boolean(),
          v.description('Whether the session was deleted successfully.'),
        ),
      }),
      v.description("The deletion's details."),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthTokenRefresh = os
  .route({
    method: 'POST',
    path: '/auth/token/refresh',
    tags: ['Auth'],
    summary: 'Refresh Authentication Token',
    description:
      "Refresh the authentication token of a customer. This is useful after authenticating a customer with a third-party service to ensure the token holds the new user's details, or when you don't want customers to re-login every day.",
  })
  .output(AuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthVerificationConfirm = os
  .route({
    method: 'POST',
    path: '/auth/verification/confirm',
    tags: ['Auth'],
    summary: 'Confirm Customer Verification',
    description:
      'Confirm a verification token of the customer. This API route is used as the last step part of the email verification flow. It can also be used for custom flows, such as phone number verification. Once successfully verified, a customer can complete their registration and log into their account.',
  })
  .input(
    v.pipe(
      v.object({
        code: v.pipe(
          v.string(),
          v.description(
            'The token, OTP, or any other code that was sent to the customer for verification.',
          ),
        ),
        code_provider: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The provider to use for verification. This is optional. When not provided, the default `token` provider is used.',
            ),
          ),
        ),
      }),
      v.description('The verification details'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthVerificationRequest = os
  .route({
    method: 'POST',
    path: '/auth/verification/request',
    tags: ['Auth'],
    summary: 'Request Customer Verification',
    description:
      'Create a verification request for a customer. This API route is used when a customer logs in, but their email requires verification. It can also be used for custom flows, such as phone number verification. Once successfully requested, a verification code will be generated and an `auth.verification_requested` event will be emitted. You can listen to this event and decide how to deliver the code to the customer.',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.object({
        entity_id: v.pipe(
          v.string(),
          v.description('The identifier of the user or customer. For example, an email address.'),
        ),
        entity_type: v.pipe(
          v.string(),
          v.description(
            'The type of identity being verified. For example, "email" or "phone_number".',
          ),
        ),
        code_provider: v.pipe(
          v.string(),
          v.description(
            'The provider to use to create the verification token or code. By default, Medusa provides a `token` provider that generates a random token. You can also implement your own provider to generate a code or OTP.',
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Custom key-value pairs that can be passed to the verification request. This is optional and can be used to store additional information related to the verification request.',
            ),
          ),
        ),
      }),
      v.description('The verification request details'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
