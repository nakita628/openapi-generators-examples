import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelRequestSchema, DeleteModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModel: t.procedure
    .input(DeleteModelRequestSchema)
    .output(DeleteModelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
