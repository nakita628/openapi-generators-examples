import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEventTrackerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteEventTrackerRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteEventTracker: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEventTrackerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
