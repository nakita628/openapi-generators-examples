import { os } from '@orpc/server'
import { DeleteProtocolsListRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101DeleteProtocolsList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
    description: 'Permanently deletes an Firewall Manager protocols list.',
    successDescription: 'Success',
  })
  .input(DeleteProtocolsListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
