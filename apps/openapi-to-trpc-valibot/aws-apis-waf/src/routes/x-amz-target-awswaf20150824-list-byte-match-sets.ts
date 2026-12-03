import { initTRPC, TRPCError } from '@trpc/server'
import { ListByteMatchSetsRequestSchema, ListByteMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListByteMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListByteMatchSets: t.procedure
    .input(ListByteMatchSetsRequestSchema)
    .output(ListByteMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
