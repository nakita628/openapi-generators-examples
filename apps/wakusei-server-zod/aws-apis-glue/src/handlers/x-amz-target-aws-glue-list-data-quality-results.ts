import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DataQualityResultFilterCriteriaSchema,
  ListDataQualityResultsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueListDataQualityResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListDataQualityResults',
    description: 'Returns all data quality execution results for your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DataQualityResultFilterCriteriaSchema,
          z.any().meta({ description: 'The filter criteria.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDataQualityResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
