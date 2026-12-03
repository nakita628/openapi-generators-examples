import { initTRPC, TRPCError } from '@trpc/server'
import { PutScheduledActionRequestSchema, PutScheduledActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServicePutScheduledActionRouter = t.router({
  postXAmzTargetAnyScaleFrontendServicePutScheduledAction: t.procedure
    .input(PutScheduledActionRequestSchema)
    .output(PutScheduledActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
