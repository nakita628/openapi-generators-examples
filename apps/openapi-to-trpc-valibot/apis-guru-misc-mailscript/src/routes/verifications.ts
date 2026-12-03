import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]))
    .output(AddVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsVerificationVerify: t.procedure
    .input(
      v.object({
        verification: v.string(),
        body: v.union([VerifyEmailRequestSchema, VerifySmsRequestSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
