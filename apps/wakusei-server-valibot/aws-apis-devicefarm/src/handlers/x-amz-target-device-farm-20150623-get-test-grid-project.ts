import { os } from '@orpc/server'
import { GetTestGridProjectRequestSchema, GetTestGridProjectResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetTestGridProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject',
    description: 'Retrieves information about a Selenium testing project.',
    successDescription: 'Success',
  })
  .input(GetTestGridProjectRequestSchema)
  .output(GetTestGridProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
