import { os } from '@orpc/server'
import {
  PutAccountSettingDefaultRequestSchema,
  PutAccountSettingDefaultResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefault = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault',
    description:
      'Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis.',
    successDescription: 'Success',
  })
  .input(PutAccountSettingDefaultRequestSchema)
  .output(PutAccountSettingDefaultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
