import { os } from '@orpc/server'
import { DeleteAppsListRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101DeleteAppsList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
    description: 'Permanently deletes an Firewall Manager applications list.',
    successDescription: 'Success',
  })
  .input(DeleteAppsListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
