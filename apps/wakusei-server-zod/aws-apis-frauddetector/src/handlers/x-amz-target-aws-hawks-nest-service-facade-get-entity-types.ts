import { os } from '@orpc/server'
import * as z from 'zod'
import { GetEntityTypesResultSchema, IdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEntityTypes',
    description:
      'Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEntityTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      name: z
        .intersection(IdentifierSchema, z.any().meta({ description: 'The name.' }))
        .exactOptional(),
    }),
  )
  .output(GetEntityTypesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
