import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListInstancesResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceListInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListInstances',
    description: 'Lists the IAM Identity Center instances that the caller has access to.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
