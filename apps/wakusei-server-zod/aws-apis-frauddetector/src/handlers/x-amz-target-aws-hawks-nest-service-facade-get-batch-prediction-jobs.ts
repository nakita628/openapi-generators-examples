import { os } from '@orpc/server'
import * as z from 'zod'
import { GetBatchPredictionJobsResultSchema, IdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchPredictionJobs',
    description:
      'Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      jobId: z
        .intersection(
          IdentifierSchema,
          z.any().meta({ description: 'The batch prediction job for which to get the details.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetBatchPredictionJobsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
