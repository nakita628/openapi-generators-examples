import { initTRPC, TRPCError } from '@trpc/server'
import { ListXssMatchSetsRequestSchema, ListXssMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListXssMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListXssMatchSets: t.procedure
    .input(ListXssMatchSetsRequestSchema)
    .output(ListXssMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
