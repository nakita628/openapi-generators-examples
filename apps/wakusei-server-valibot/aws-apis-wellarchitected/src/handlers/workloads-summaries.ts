import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWorkloadsOutputSchema } from '../components'

export const postWorkloadsSummaries = os
  .route({
    method: 'POST',
    path: '/workloadsSummaries',
    description: 'Paginated list of workloads.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkloadNamePrefix: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'An optional string added to the beginning of each workload name returned in the results.',
          ),
        ),
      ),
    }),
  )
  .output(ListWorkloadsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
