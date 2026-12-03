import { initTRPC, TRPCError } from '@trpc/server'
import { SendEventRequestSchema, SendEventResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeSendEventRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeSendEvent: t.procedure
    .input(SendEventRequestSchema)
    .output(SendEventResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
