import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, PhoneNumberSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  postPhoneNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ phone_number_id: v.string() }))
    .output(PhoneNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ phone_number_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersPhoneNumberId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdPrepareVerification: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdAttemptVerification: t.procedure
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
        honor_lockout: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
