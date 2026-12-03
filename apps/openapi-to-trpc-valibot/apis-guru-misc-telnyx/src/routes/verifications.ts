import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  CreateVerificationResponseSchema,
  ListVerificationsResponseSchema,
  RetrieveVerificationResponseSchema,
  VerifyVerificationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerificationsByPhoneNumberPhoneNumber: t.procedure
    .input(
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
      }),
    )
    .output(ListVerificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsByPhoneNumberPhoneNumberActionsVerify: t.procedure
    .input(
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('This is the code the user submits for verification.'),
          v.metadata({ examples: ['17686'] }),
        ),
      }),
    )
    .output(VerifyVerificationCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsCall: t.procedure
    .input(CreateVerificationRequestCallSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsFlashcall: t.procedure
    .input(CreateVerificationRequestFlashcallSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsPsd2: t.procedure
    .input(CreateVerificationRequestPSD2Schema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsSms: t.procedure
    .input(CreateVerificationRequestSMSSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsWhatsapp: t.procedure
    .input(CreateVerificationRequestWhatsappSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerificationsVerificationId: t.procedure
    .input(
      v.object({
        verification_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    )
    .output(RetrieveVerificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
