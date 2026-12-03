import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEngineVersionsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListEngineVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
    description:
      'Returns a list of engine versions that are available to choose from, including the Auto option.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListEngineVersionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
