import { os } from '@orpc/server'
import * as z from 'zod'
import { GetExternalModelsResultSchema, StringSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetExternalModels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetExternalModels',
    description:
      'Gets the details for one or more Amazon SageMaker models that have been imported into the service. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetExternalModelsResult</code> as part of your request. A null pagination token fetches the records from the beginning. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      modelEndpoint: z
        .intersection(
          StringSchema,
          z.any().meta({ description: 'The Amazon SageMaker model endpoint.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetExternalModelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
