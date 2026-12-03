import { initTRPC, TRPCError } from '@trpc/server'
import { GetEventRequestSchema, GetEventResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEvent: t.procedure
    .input(GetEventRequestSchema)
    .output(GetEventResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
