import { initTRPC, TRPCError } from '@trpc/server'
import { TerminateSessionRequestSchema, TerminateSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMTerminateSessionRouter = t.router({
  postXAmzTargetAmazonSSMTerminateSession: t.procedure
    .input(TerminateSessionRequestSchema)
    .output(TerminateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
