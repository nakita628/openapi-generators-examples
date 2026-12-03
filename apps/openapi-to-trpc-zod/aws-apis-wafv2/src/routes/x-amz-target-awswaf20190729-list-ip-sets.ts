import { initTRPC, TRPCError } from '@trpc/server'
import { ListIPSetsRequestSchema, ListIPSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListIPSetsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListIPSets: t.procedure
    .input(ListIPSetsRequestSchema)
    .output(ListIPSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
