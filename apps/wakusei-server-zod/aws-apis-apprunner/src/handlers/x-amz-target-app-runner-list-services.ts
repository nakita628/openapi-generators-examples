import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServicesResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListServices',
    description:
      'Returns a list of running App Runner services in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
