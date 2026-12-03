import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorkloadsOutputSchema } from '../components'

const t = initTRPC.create()

export const workloadsSummariesRouter = t.router({
  postWorkloadsSummaries: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkloadNamePrefix: z
          .string()
          .max(100)
          .meta({
            description:
              'An optional string added to the beginning of each workload name returned in the results.',
          })
          .exactOptional(),
      }),
    )
    .output(ListWorkloadsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
