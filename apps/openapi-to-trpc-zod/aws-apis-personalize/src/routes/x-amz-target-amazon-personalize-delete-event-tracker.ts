import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEventTrackerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteEventTrackerRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteEventTracker: t.procedure
    .input(DeleteEventTrackerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
