import { os } from '@orpc/server'
import { GetAppsListRequestSchema, GetAppsListResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetAppsList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetAppsList',
    description: 'Returns information about the specified Firewall Manager applications list.',
    successDescription: 'Success',
  })
  .input(GetAppsListRequestSchema)
  .output(GetAppsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
