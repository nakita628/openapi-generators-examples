import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListByoipCidrsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
    description:
      'Lists the IP address ranges that were specified in calls to <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/ProvisionByoipCidr.html">ProvisionByoipCidr</a>, including the current state and a history of state changes.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListByoipCidrsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
