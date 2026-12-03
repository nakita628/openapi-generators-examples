import { initTRPC, TRPCError } from '@trpc/server'
import { ListRegexMatchSetsRequestSchema, ListRegexMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRegexMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRegexMatchSets: t.procedure
    .input(ListRegexMatchSetsRequestSchema)
    .output(ListRegexMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
