import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, PhoneNumberSchema } from '../components'

export const postPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone_numbers',
    tags: ['Phone Numbers'],
    summary: 'Create a phone number',
    description: 'Create a new phone number',
    successDescription: 'Success',
  })
  .input(
    v.object({
      user_id: v.pipe(v.string(), v.description('The ID representing the user')),
      phone_number: v.pipe(
        v.string(),
        v.description(
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
        ),
      ),
      verified: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('When created, the phone number will be marked as verified.'),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
          ),
        ),
      ),
      reserved_for_second_factor: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
          ),
        ),
      ),
    }),
  )
  .output(PhoneNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersPhoneNumberId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/{phone_number_id}',
    tags: ['Phone Numbers'],
    summary: 'Retrieve a phone number',
    description: 'Returns the details of a phone number',
    successDescription: 'Success',
  })
  .input(v.object({ phone_number_id: v.string() }))
  .output(PhoneNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumbersPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone_numbers/{phone_number_id}',
    tags: ['Phone Numbers'],
    summary: 'Delete a phone number',
    description: 'Delete the phone number with the given ID',
    successDescription: 'Deleted Object',
  })
  .input(v.object({ phone_number_id: v.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumbersPhoneNumberId = os
  .route({
    method: 'PATCH',
    path: '/phone_numbers/{phone_number_id}',
    tags: ['Phone Numbers'],
    summary: 'Update a phone number',
    description: 'Updates a phone number',
    successDescription: 'Success',
  })
  .input(
    v.object({
      phone_number_id: v.string(),
      verified: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('The phone number will be marked as verified.'),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Set this phone number as the primary phone number for the user.'),
        ),
      ),
      reserved_for_second_factor: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
          ),
        ),
      ),
    }),
  )
  .output(PhoneNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersPhoneNumberIdPrepareVerification = os
  .route({
    method: 'POST',
    path: '/phone_numbers/{phone_number_id}/prepare_verification',
    tags: ['Phone Numbers'],
    summary: 'Send a verification code to a phone number',
    description:
      'Sends a one-time code to the given phone number so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
    successDescription:
      'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  })
  .input(v.object({ phone_number_id: v.string() }))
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

export const postPhoneNumbersPhoneNumberIdAttemptVerification = os
  .route({
    method: 'POST',
    path: '/phone_numbers/{phone_number_id}/attempt_verification',
    tags: ['Phone Numbers'],
    summary: 'Verify a code sent to a phone number',
    description:
      'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code for this verification\ncould not be sent (the SMS provider refused or failed the send after\nprepare_verification had returned), the attempt is rejected with a\n`verification_code_not_sent` error and no attempt is counted; call\nprepare_verification again to send a new code. If too many codes have been\nchecked for this phone number recently, the attempt is rejected with a\n`verification_code_too_many_attempts` error and no attempt is counted; the\nlimit is per phone number, so wait for the `Retry-After` period rather than\nsending a new code. If the code\nis correct and the phone number is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified phone number is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
    successDescription:
      'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  })
  .input(
    v.object({
      phone_number_id: v.string(),
      verification_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the verification to check, such as one returned by prepare_verification',
        ),
      ),
      code: v.pipe(
        v.string(),
        v.description('The verification code that was sent to the phone number'),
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
