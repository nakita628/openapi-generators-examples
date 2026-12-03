import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, PhoneNumberSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  postPhoneNumbers: t.procedure
    .input(
      z.object({
        user_id: z.string().meta({ description: 'The ID representing the user' }),
        phone_number: z
          .string()
          .meta({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: 'When created, the phone number will be marked as verified.' })
          .exactOptional(),
        primary: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
          })
          .exactOptional(),
        reserved_for_second_factor: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
          })
          .exactOptional(),
      }),
    )
    .output(PhoneNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(z.object({ phone_number_id: z.string() }))
    .output(PhoneNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(z.object({ phone_number_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersPhoneNumberId: t.procedure
    .input(
      z.object({
        phone_number_id: z.string(),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: 'The phone number will be marked as verified.' })
          .exactOptional(),
        primary: z
          .boolean()
          .nullable()
          .meta({ description: 'Set this phone number as the primary phone number for the user.' })
          .exactOptional(),
        reserved_for_second_factor: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
          })
          .exactOptional(),
      }),
    )
    .output(PhoneNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdPrepareVerification: t.procedure
    .input(z.object({ phone_number_id: z.string() }))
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
  postPhoneNumbersPhoneNumberIdAttemptVerification: t.procedure
    .input(
      z.object({
        phone_number_id: z.string(),
        verification_id: z
          .string()
          .meta({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
        code: z
          .string()
          .meta({ description: 'The verification code that was sent to the phone number' }),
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
