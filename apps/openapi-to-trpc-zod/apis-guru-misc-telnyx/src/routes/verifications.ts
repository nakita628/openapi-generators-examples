import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        phone_number: z
          .string()
          .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
      }),
    )
    .output(ListVerificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsByPhoneNumberPhoneNumberActionsVerify: t.procedure
    .input(
      z.object({
        phone_number: z
          .string()
          .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
        code: z
          .string()
          .meta({
            description: 'This is the code the user submits for verification.',
            examples: ['17686'],
          }),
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
      z.object({
        verification_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    )
    .output(RetrieveVerificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
