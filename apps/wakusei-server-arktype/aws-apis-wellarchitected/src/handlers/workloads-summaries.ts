import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListWorkloadsOutputSchema } from '../components'

export const postWorkloadsSummaries = os
  .route({
    method: 'POST',
    path: '/workloadsSummaries',
    description: 'Paginated list of workloads.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'WorkloadNamePrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An optional string added to the beginning of each workload name returned in the results.',
        ),
    }),
  )
  .output(ListWorkloadsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
