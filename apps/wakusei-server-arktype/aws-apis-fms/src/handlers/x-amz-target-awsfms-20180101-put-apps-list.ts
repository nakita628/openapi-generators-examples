import { os } from '@orpc/server'
import { PutAppsListRequestSchema, PutAppsListResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101PutAppsList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.PutAppsList',
    description: 'Creates an Firewall Manager applications list.',
    successDescription: 'Success',
  })
  .input(PutAppsListRequestSchema)
  .output(PutAppsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
