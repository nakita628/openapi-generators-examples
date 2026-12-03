import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessTokenResponseSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  TOTPPhoneChallengeResponseSchema,
  WebAuthnChallengeResponseSchema,
} from '../components'

export const postFactors = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFactorsFactorIdChallenge = os
  .route({
    method: 'POST',
    path: '/factors/{factorId}/challenge',
    tags: ['user'],
    summary: 'Create a new challenge for a MFA factor.',
    successDescription:
      'A new challenge was generated for the factor. Use `POST /factors/{factorId}/verify` to verify the challenge.\n',
  })
  .input(type({ factorId: type('string.uuid'), 'channel?': type("'sms' | 'whatsapp'") }))
  .output(type(TOTPPhoneChallengeResponseSchema).or(WebAuthnChallengeResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFactorsFactorIdVerify = os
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
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFactorsFactorId = os
  .route({
    method: 'DELETE',
    path: '/factors/{factorId}',
    tags: ['user'],
    summary: 'Remove a MFA factor from a user.',
    successDescription:
      "This MFA factor is removed (unenrolled) and cannot be used for increasing the AAL level of user's sessions. Client libraries should use the `POST /token?grant_type=refresh_token` endpoint to get a new access and refresh token with a decreased AAL.\n",
  })
  .input(type({ factorId: type('string.uuid') }))
  .output(type({ 'id?': 'string.uuid' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactorsRecoveryCodes = os
  .route({
    method: 'GET',
    path: '/factors/recovery-codes',
    tags: ['user'],
    summary: "Get the status of the user's MFA recovery codes.",
    description:
      'Returns the recovery-code factor ID together with the total number of codes and how many are still unused. Code values are never returned after generation. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
    successDescription: "The user's recovery-code status.",
  })
  .output(MFARecoveryCodesStatusSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFactorsRecoveryCodes = os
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
  .output(MFARecoveryCodesSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFactorsRecoveryCodes = os
  .route({
    method: 'DELETE',
    path: '/factors/recovery-codes',
    tags: ['user'],
    summary: "Revoke the user's MFA recovery codes.",
    description:
      'Removes the recovery-code factor and all of its codes. Sessions that reached AAL2 with a recovery code are downgraded to AAL1. Requires an AAL2 session. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
    successDescription: 'The recovery-code factor was removed.',
  })
  .output(type({ 'id?': 'string.uuid' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFactorsRecoveryCodesVerify = os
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
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFactorsRecoveryCodesRegenerate = os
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
  .output(MFARecoveryCodesSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
