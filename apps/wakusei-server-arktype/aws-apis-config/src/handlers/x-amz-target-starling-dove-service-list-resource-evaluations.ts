import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListResourceEvaluationsResponseSchema,
  ResourceEvaluationFiltersSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceListResourceEvaluations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
    description: 'Returns a list of proactive resource evaluations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(ResourceEvaluationFiltersSchema).and(
        type('unknown').describe('Returns a <code>ResourceEvaluationFilters</code> object.'),
      ),
    }),
  )
  .output(ListResourceEvaluationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
