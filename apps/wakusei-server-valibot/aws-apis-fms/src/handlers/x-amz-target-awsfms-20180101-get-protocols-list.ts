import { os } from '@orpc/server'
import { GetProtocolsListRequestSchema, GetProtocolsListResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetProtocolsList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
    description: 'Returns information about the specified Firewall Manager protocols list.',
    successDescription: 'Success',
  })
  .input(GetProtocolsListRequestSchema)
  .output(GetProtocolsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
