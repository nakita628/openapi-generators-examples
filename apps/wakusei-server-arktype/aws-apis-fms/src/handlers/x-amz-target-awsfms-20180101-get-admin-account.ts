import { os } from '@orpc/server'
import { GetAdminAccountRequestSchema, GetAdminAccountResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetAdminAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
    description:
      'Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator.',
    successDescription: 'Success',
  })
  .input(GetAdminAccountRequestSchema)
  .output(GetAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
