import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEventRequestSchema, DeleteEventResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEventRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEvent: t.procedure
    .input(DeleteEventRequestSchema)
    .output(DeleteEventResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
