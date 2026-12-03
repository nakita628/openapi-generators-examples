import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEngineVersionsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListEngineVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
    description:
      'Returns a list of engine versions that are available to choose from, including the Auto option.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListEngineVersionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
