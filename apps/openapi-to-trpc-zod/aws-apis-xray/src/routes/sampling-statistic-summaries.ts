import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

const t = initTRPC.create()

export const SamplingStatisticSummariesRouter = t.router({
  postSamplingStatisticSummaries: t.procedure
    .input(z.object({ NextToken: z.string().exactOptional() }))
    .output(GetSamplingStatisticSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
