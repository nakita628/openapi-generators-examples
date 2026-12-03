import { initTRPC, TRPCError } from '@trpc/server'
import { PutEventsRequestSchema, PutEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutEventsRouter = t.router({
  postXAmzTargetAWSEventsPutEvents: t.procedure
    .input(PutEventsRequestSchema)
    .output(PutEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
