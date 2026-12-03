import { initTRPC, TRPCError } from '@trpc/server'
import { ListByteMatchSetsRequestSchema, ListByteMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListByteMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListByteMatchSets: t.procedure
    .input(ListByteMatchSetsRequestSchema)
    .output(ListByteMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
