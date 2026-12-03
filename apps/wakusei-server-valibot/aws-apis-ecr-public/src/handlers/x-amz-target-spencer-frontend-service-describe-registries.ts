import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeRegistriesResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceDescribeRegistries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    description: 'Returns details for a public registry.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(DescribeRegistriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
