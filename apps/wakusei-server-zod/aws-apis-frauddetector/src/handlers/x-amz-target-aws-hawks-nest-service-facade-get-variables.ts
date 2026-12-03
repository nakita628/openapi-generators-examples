import { os } from '@orpc/server'
import * as z from 'zod'
import { GetVariablesResultSchema, StringSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetVariables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetVariables',
    description:
      'Gets all of the variables or the specific variable. This is a paginated API. Providing null <code>maxSizePerPage</code> results in retrieving maximum of 100 records per page. If you provide <code>maxSizePerPage</code> the value must be between 50 and 100. To get the next page result, a provide a pagination token from <code>GetVariablesResult</code> as part of your request. Null pagination token fetches the records from the beginning. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      name: z
        .intersection(StringSchema, z.any().meta({ description: 'The name of the variable. ' }))
        .exactOptional(),
    }),
  )
  .output(GetVariablesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
