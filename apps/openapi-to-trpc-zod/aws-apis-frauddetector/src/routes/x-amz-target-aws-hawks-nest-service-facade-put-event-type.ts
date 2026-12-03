import { initTRPC, TRPCError } from '@trpc/server'
import { PutEventTypeRequestSchema, PutEventTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutEventTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutEventType: t.procedure
    .input(PutEventTypeRequestSchema)
    .output(PutEventTypeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
