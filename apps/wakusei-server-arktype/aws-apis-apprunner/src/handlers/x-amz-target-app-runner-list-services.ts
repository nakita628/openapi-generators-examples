import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListServicesResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListServices',
    description:
      'Returns a list of running App Runner services in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
