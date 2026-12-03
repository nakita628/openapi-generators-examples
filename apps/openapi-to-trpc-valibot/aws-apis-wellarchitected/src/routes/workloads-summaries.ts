import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWorkloadsOutputSchema } from '../components'

const t = initTRPC.create()

export const workloadsSummariesRouter = t.router({
  postWorkloadsSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          WorkloadNamePrefix: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'An optional string added to the beginning of each workload name returned in the results.',
            ),
          ),
        }),
      ),
    )
    .output(ListWorkloadsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
