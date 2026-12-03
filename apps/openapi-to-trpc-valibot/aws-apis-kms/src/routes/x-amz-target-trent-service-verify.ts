import { initTRPC, TRPCError } from '@trpc/server'
import { VerifyRequestSchema, VerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceVerifyRouter = t.router({
  postXAmzTargetTrentServiceVerify: t.procedure
    .input(VerifyRequestSchema)
    .output(VerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
