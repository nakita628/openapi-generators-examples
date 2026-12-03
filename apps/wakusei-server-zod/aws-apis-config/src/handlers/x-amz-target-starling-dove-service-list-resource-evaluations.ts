import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          ResourceEvaluationFiltersSchema,
          z.any().meta({ description: 'Returns a <code>ResourceEvaluationFilters</code> object.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResourceEvaluationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
