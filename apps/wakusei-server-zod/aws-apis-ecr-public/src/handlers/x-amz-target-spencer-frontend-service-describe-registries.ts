import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeRegistriesResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceDescribeRegistries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    description: 'Returns details for a public registry.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(DescribeRegistriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
