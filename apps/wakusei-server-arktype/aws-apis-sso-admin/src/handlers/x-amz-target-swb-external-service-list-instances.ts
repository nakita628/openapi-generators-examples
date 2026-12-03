import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListInstancesResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceListInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListInstances',
    description: 'Lists the IAM Identity Center instances that the caller has access to.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
