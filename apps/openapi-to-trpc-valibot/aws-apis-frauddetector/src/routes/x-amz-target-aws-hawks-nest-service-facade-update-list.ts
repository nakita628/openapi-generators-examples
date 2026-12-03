import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateListRequestSchema, UpdateListResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateListRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateList: t.procedure
    .input(UpdateListRequestSchema)
    .output(UpdateListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
