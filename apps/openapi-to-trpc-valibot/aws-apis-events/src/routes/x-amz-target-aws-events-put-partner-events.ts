import { initTRPC, TRPCError } from '@trpc/server'
import { PutPartnerEventsRequestSchema, PutPartnerEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutPartnerEventsRouter = t.router({
  postXAmzTargetAWSEventsPutPartnerEvents: t.procedure
    .input(PutPartnerEventsRequestSchema)
    .output(PutPartnerEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
