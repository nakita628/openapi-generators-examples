import { initTRPC, TRPCError } from '@trpc/server'
import { CancelCommandRequestSchema, CancelCommandResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCancelCommandRouter = t.router({
  postXAmzTargetAmazonSSMCancelCommand: t.procedure
    .input(CancelCommandRequestSchema)
    .output(CancelCommandResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
