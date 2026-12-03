import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      user_id: type('string').describe('The ID representing the user'),
      email_address: type('string').describe(
        'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      ),
      'verified?': type('boolean | null').describe(
        'When created, the email address will be marked as verified.',
      ),
      'primary?': type('boolean | null').describe(
        'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
      ),
      'notify_primary_email_address_changed?': type('boolean | null').describe(
        "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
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
  .input(type({ email_address_id: type('string') }))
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
  .input(type({ email_address_id: type('string') }))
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
    type({
      email_address_id: type('string'),
      'verified?': type('boolean | null').describe('The email address will be marked as verified.'),
      'primary?': type('boolean | null').describe(
        'Set this email address as the primary email address for the user.',
      ),
      'notify_primary_email_address_changed?': type('boolean | null').describe(
        "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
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
  .input(type({ email_address_id: type('string') }))
  .output(
    type({
      'object?': type('string').describe('The type of the verification object.'),
      'id?': type('string').describe(
        'The ID of the verification. Pass this to attempt_verification.',
      ),
      'status?': type('string').describe(
        'The status of the verification (unverified, verified, expired, or failed).',
      ),
      'strategy?': type('string').describe('The verification strategy (email_code or phone_code).'),
      'attempts?': type('number.integer | null').describe(
        'The number of attempts made against this verification.',
      ),
      'expire_at?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Unix timestamp (milliseconds) at which the code expires.'),
      'channel?': type('string | null').describe(
        'The channel the code was sent over (phone numbers only).',
      ),
      '+': 'reject',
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
    type({
      email_address_id: type('string'),
      verification_id: type('string').describe(
        'The ID of the verification to check, such as one returned by prepare_verification',
      ),
      code: type('string').describe('The verification code that was sent to the email address'),
      'honor_lockout?': type('boolean').describe(
        "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      ),
    }),
  )
  .output(
    type({
      'object?': type('string').describe('The type of the verification object.'),
      'id?': type('string').describe(
        'The ID of the verification. Pass this to attempt_verification.',
      ),
      'status?': type('string').describe(
        'The status of the verification (unverified, verified, expired, or failed).',
      ),
      'strategy?': type('string').describe('The verification strategy (email_code or phone_code).'),
      'attempts?': type('number.integer | null').describe(
        'The number of attempts made against this verification.',
      ),
      'expire_at?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Unix timestamp (milliseconds) at which the code expires.'),
      'channel?': type('string | null').describe(
        'The channel the code was sent over (phone numbers only).',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
