import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateModelRequestSchema, UpdateModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModel: t.procedure
    .input(UpdateModelRequestSchema)
    .output(UpdateModelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
