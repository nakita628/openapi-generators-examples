import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEventsByEventTypeRequestSchema,
  DeleteEventsByEventTypeResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventType: t.procedure
    .input(DeleteEventsByEventTypeRequestSchema)
    .output(DeleteEventsByEventTypeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
