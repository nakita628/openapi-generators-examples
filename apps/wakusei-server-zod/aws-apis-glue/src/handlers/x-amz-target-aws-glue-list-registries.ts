import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRegistriesResponseSchema } from '../components'

export const postXAmzTargetAWSGlueListRegistries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListRegistries',
    description:
      'Returns a list of registries that you have created, with minimal registry information. Registries in the <code>Deleting</code> status will not be included in the results. Empty results will be returned if there are no registries available.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListRegistriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
