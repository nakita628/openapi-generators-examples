import { os } from '@orpc/server'
import {
  CreateTestGridProjectRequestSchema,
  CreateTestGridProjectResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623CreateTestGridProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject',
    description:
      'Creates a Selenium testing project. Projects are used to track <a>TestGridSession</a> instances.',
    successDescription: 'Success',
  })
  .input(CreateTestGridProjectRequestSchema)
  .output(CreateTestGridProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
