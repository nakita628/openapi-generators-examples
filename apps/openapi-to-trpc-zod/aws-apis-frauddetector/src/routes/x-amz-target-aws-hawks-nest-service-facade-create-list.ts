import { initTRPC, TRPCError } from '@trpc/server'
import { CreateListRequestSchema, CreateListResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateListRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateList: t.procedure
    .input(CreateListRequestSchema)
    .output(CreateListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
