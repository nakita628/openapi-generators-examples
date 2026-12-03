import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          accountId: v.string(),
          providerAccountId: v.string(),
          verificationType: v.string(),
        }),
      ),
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
