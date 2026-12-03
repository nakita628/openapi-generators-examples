import { initTRPC, TRPCError } from '@trpc/server'
import { ListResourceSetsRequestSchema, ListResourceSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListResourceSetsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListResourceSets: t.procedure
    .input(ListResourceSetsRequestSchema)
    .output(ListResourceSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
