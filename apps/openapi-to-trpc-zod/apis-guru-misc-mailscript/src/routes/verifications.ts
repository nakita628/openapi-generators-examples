import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  GetAllVerificationsResponseSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerifications: t.procedure.output(GetAllVerificationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVerifications: t.procedure
    .input(z.xor([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]))
    .output(AddVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsVerificationVerify: t.procedure
    .input(
      z.object({
        verification: z.string(),
        body: z.xor([VerifyEmailRequestSchema, VerifySmsRequestSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
