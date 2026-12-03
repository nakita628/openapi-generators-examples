import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, EmailAddressSchema } from '../components'

export const postEmailAddresses = os
  .route({
    method: 'POST',
    path: '/email_addresses',
    tags: ['Email Addresses'],
    summary: 'Create an email address',
    description: 'Create a new email address',
    successDescription: 'Success',
  })
  .input(
    z.object({
      user_id: z.string().meta({ description: 'The ID representing the user' }),
      email_address: z
        .string()
        .meta({
          description:
            'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        }),
      verified: z
        .boolean()
        .nullable()
        .meta({ description: 'When created, the email address will be marked as verified.' })
        .exactOptional(),
      primary: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
        })
        .exactOptional(),
      notify_primary_email_address_changed: z
        .boolean()
        .nullable()
        .default(false)
        .meta({
          description:
            "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        })
        .exactOptional(),
    }),
  )
  .output(EmailAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailAddressesEmailAddressId = os
  .route({
    method: 'GET',
    path: '/email_addresses/{email_address_id}',
    tags: ['Email Addresses'],
    summary: 'Retrieve an email address',
    description: 'Returns the details of an email address.',
    successDescription: 'Success',
  })
  .input(z.object({ email_address_id: z.string() }))
  .output(EmailAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmailAddressesEmailAddressId = os
  .route({
    method: 'DELETE',
    path: '/email_addresses/{email_address_id}',
    tags: ['Email Addresses'],
    summary: 'Delete an email address',
    description: 'Delete the email address with the given ID',
    successDescription: 'Deleted Object',
  })
  .input(z.object({ email_address_id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEmailAddressesEmailAddressId = os
  .route({
    method: 'PATCH',
    path: '/email_addresses/{email_address_id}',
    tags: ['Email Addresses'],
    summary: 'Update an email address',
    description: 'Updates an email address.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      email_address_id: z.string(),
      verified: z
        .boolean()
        .nullable()
        .meta({ description: 'The email address will be marked as verified.' })
        .exactOptional(),
      primary: z
        .boolean()
        .nullable()
        .meta({ description: 'Set this email address as the primary email address for the user.' })
        .exactOptional(),
      notify_primary_email_address_changed: z
        .boolean()
        .nullable()
        .default(false)
        .meta({
          description:
            "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        })
        .exactOptional(),
    }),
  )
  .output(EmailAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailAddressesEmailAddressIdPrepareVerification = os
  .route({
    method: 'POST',
    path: '/email_addresses/{email_address_id}/prepare_verification',
    tags: ['Email Addresses'],
    summary: 'Send a verification code to an email address',
    description:
      'Sends a one-time code to the given email address so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
    successDescription:
      'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  })
  .input(z.object({ email_address_id: z.string() }))
  .output(
    z.strictObject({
      object: z
        .string()
        .meta({ description: 'The type of the verification object.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The status of the verification (unverified, verified, expired, or failed).',
        })
        .exactOptional(),
      strategy: z
        .string()
        .meta({ description: 'The verification strategy (email_code or phone_code).' })
        .exactOptional(),
      attempts: z
        .int()
        .nullable()
        .meta({ description: 'The number of attempts made against this verification.' })
        .exactOptional(),
      expire_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
        .exactOptional(),
      channel: z
        .string()
        .nullable()
        .meta({ description: 'The channel the code was sent over (phone numbers only).' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailAddressesEmailAddressIdAttemptVerification = os
  .route({
    method: 'POST',
    path: '/email_addresses/{email_address_id}/attempt_verification',
    tags: ['Email Addresses'],
    summary: 'Verify a code sent to an email address',
    description:
      'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code\nis correct and the email address is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified email address is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
    successDescription:
      'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  })
  .input(
    z.object({
      email_address_id: z.string(),
      verification_id: z
        .string()
        .meta({
          description:
            'The ID of the verification to check, such as one returned by prepare_verification',
        }),
      code: z
        .string()
        .meta({ description: 'The verification code that was sent to the email address' }),
      honor_lockout: z
        .boolean()
        .default(false)
        .meta({
          description:
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      object: z
        .string()
        .meta({ description: 'The type of the verification object.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The status of the verification (unverified, verified, expired, or failed).',
        })
        .exactOptional(),
      strategy: z
        .string()
        .meta({ description: 'The verification strategy (email_code or phone_code).' })
        .exactOptional(),
      attempts: z
        .int()
        .nullable()
        .meta({ description: 'The number of attempts made against this verification.' })
        .exactOptional(),
      expire_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
        .exactOptional(),
      channel: z
        .string()
        .nullable()
        .meta({ description: 'The channel the code was sent over (phone numbers only).' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
