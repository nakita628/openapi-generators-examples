import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.pipe(v.string(), v.description('The ID representing the user')),
      email_address: v.pipe(
        v.string(),
        v.description(
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        ),
      ),
      verified: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('When created, the email address will be marked as verified.'),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
          ),
        ),
      ),
      notify_primary_email_address_changed: v.pipe(
        v.optional(v.nullable(v.boolean()), false),
        v.description(
          "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        ),
      ),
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
  .input(v.object({ email_address_id: v.string() }))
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
  .input(v.object({ email_address_id: v.string() }))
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
    v.object({
      email_address_id: v.string(),
      verified: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('The email address will be marked as verified.'),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Set this email address as the primary email address for the user.'),
        ),
      ),
      notify_primary_email_address_changed: v.optional(
        v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          ),
        ),
      ),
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
  .input(v.object({ email_address_id: v.string() }))
  .output(
    v.partial(
      v.strictObject({
        object: v.pipe(v.string(), v.description('The type of the verification object.')),
        id: v.pipe(
          v.string(),
          v.description('The ID of the verification. Pass this to attempt_verification.'),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'The status of the verification (unverified, verified, expired, or failed).',
          ),
        ),
        strategy: v.pipe(
          v.string(),
          v.description('The verification strategy (email_code or phone_code).'),
        ),
        attempts: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The number of attempts made against this verification.'),
        ),
        expire_at: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Unix timestamp (milliseconds) at which the code expires.'),
        ),
        channel: v.pipe(
          v.nullable(v.string()),
          v.description('The channel the code was sent over (phone numbers only).'),
        ),
      }),
    ),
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
    v.object({
      email_address_id: v.string(),
      verification_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the verification to check, such as one returned by prepare_verification',
        ),
      ),
      code: v.pipe(
        v.string(),
        v.description('The verification code that was sent to the email address'),
      ),
      honor_lockout: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.strictObject({
        object: v.pipe(v.string(), v.description('The type of the verification object.')),
        id: v.pipe(
          v.string(),
          v.description('The ID of the verification. Pass this to attempt_verification.'),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'The status of the verification (unverified, verified, expired, or failed).',
          ),
        ),
        strategy: v.pipe(
          v.string(),
          v.description('The verification strategy (email_code or phone_code).'),
        ),
        attempts: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The number of attempts made against this verification.'),
        ),
        expire_at: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Unix timestamp (milliseconds) at which the code expires.'),
        ),
        channel: v.pipe(
          v.nullable(v.string()),
          v.description('The channel the code was sent over (phone numbers only).'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
