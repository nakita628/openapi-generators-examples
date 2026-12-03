import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeRegistriesResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceDescribeRegistries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    description: 'Returns details for a public registry.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(DescribeRegistriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
