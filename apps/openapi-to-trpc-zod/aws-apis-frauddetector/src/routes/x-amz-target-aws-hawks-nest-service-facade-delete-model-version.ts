import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelVersionRequestSchema, DeleteModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersion: t.procedure
    .input(DeleteModelVersionRequestSchema)
    .output(DeleteModelVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
