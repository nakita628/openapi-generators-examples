import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

const t = initTRPC.create()

export const SamplingStatisticSummariesRouter = t.router({
  postSamplingStatisticSummaries: t.procedure
    .input(v.partial(v.object({ NextToken: v.string() })))
    .output(GetSamplingStatisticSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
