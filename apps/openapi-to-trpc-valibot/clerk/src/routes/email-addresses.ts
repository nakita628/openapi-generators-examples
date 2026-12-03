import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, EmailAddressSchema } from '../components'

const t = initTRPC.create()

export const emailAddressesRouter = t.router({
  postEmailAddresses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(v.object({ email_address_id: v.string() }))
    .output(EmailAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(v.object({ email_address_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailAddressesEmailAddressId: t.procedure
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
        notify_primary_email_address_changed: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          ),
        ),
      }),
    )
    .output(EmailAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdPrepareVerification: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdAttemptVerification: t.procedure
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
