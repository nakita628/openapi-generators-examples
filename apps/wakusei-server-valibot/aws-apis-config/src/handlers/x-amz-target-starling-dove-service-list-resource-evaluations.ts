import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          ResourceEvaluationFiltersSchema,
          v.pipe(
            v.any(),
            v.description('Returns a <code>ResourceEvaluationFilters</code> object.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListResourceEvaluationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
