import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorkloadsOutputSchema } from '../components'

export const postWorkloadsSummaries = os
  .route({
    method: 'POST',
    path: '/workloadsSummaries',
    description: 'Paginated list of workloads.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
