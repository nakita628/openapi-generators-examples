import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  UpdateVerificationRequestSchema,
  VerificationRequestSchema,
  VerificationResponseSchema,
  VerificationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const verificationRouter = t.router({
  getVerification: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        providerAccountId: z.string().exactOptional(),
        verificationType: z.string().exactOptional(),
      }),
    )
    .output(VerificationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVerification: t.procedure
    .input(UpdateVerificationRequestSchema)
    .output(VerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerification: t.procedure
    .input(VerificationRequestSchema)
    .output(VerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
