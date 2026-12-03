import { os } from '@orpc/server'
import { GetAccountSettingsRequestSchema, GetAccountSettingsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetAccountSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetAccountSettings',
    description:
      'Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account.',
    successDescription: 'Success',
  })
  .input(GetAccountSettingsRequestSchema)
  .output(GetAccountSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
