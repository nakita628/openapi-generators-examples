import { os } from '@orpc/server'
import { PutProtocolsListRequestSchema, PutProtocolsListResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101PutProtocolsList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
    description: 'Creates an Firewall Manager protocols list.',
    successDescription: 'Success',
  })
  .input(PutProtocolsListRequestSchema)
  .output(PutProtocolsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
