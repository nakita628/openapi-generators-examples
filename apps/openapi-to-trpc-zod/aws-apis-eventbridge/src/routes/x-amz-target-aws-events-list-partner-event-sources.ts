import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListPartnerEventSourcesRequestSchema,
  ListPartnerEventSourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListPartnerEventSourcesRouter = t.router({
  postXAmzTargetAWSEventsListPartnerEventSources: t.procedure
    .input(ListPartnerEventSourcesRequestSchema)
    .output(ListPartnerEventSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
