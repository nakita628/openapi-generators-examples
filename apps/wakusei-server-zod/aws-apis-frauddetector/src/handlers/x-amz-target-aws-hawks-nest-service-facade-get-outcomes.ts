import { os } from '@orpc/server'
import * as z from 'zod'
import { GetOutcomesResultSchema, IdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetOutcomes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetOutcomes',
    description:
      'Gets one or more outcomes. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 100 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the pagination token from the <code>GetOutcomesResult</code> as part of your request. A null pagination token fetches the records from the beginning. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      name: z
        .intersection(
          IdentifierSchema,
          z.any().meta({ description: 'The name of the outcome or outcomes to get.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetOutcomesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
