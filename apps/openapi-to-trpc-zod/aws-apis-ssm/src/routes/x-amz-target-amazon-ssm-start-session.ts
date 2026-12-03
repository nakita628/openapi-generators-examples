import { initTRPC, TRPCError } from '@trpc/server'
import { StartSessionRequestSchema, StartSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartSessionRouter = t.router({
  postXAmzTargetAmazonSSMStartSession: t.procedure
    .input(StartSessionRequestSchema)
    .output(StartSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
