import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModelVersionRequestSchema, CreateModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersion: t.procedure
    .input(CreateModelVersionRequestSchema)
    .output(CreateModelVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
