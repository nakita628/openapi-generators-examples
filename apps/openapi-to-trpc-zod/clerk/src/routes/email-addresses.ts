import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, EmailAddressSchema } from '../components'

const t = initTRPC.create()

export const emailAddressesRouter = t.router({
  postEmailAddresses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(z.object({ email_address_id: z.string() }))
    .output(EmailAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(z.object({ email_address_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailAddressesEmailAddressId: t.procedure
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
          .meta({
            description: 'Set this email address as the primary email address for the user.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdPrepareVerification: t.procedure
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
            description:
              'The status of the verification (unverified, verified, expired, or failed).',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdAttemptVerification: t.procedure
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
            description:
              'The status of the verification (unverified, verified, expired, or failed).',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
