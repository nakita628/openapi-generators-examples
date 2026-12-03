import { os } from '@orpc/server'
import * as z from 'zod'
import { ListInstancesResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceListInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListInstances',
    description: 'Lists the IAM Identity Center instances that the caller has access to.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
