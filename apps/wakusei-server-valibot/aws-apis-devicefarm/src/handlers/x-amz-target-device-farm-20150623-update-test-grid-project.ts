import { os } from '@orpc/server'
import {
  UpdateTestGridProjectRequestSchema,
  UpdateTestGridProjectResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateTestGridProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject',
    description: 'Change details of a project.',
    successDescription: 'Success',
  })
  .input(UpdateTestGridProjectRequestSchema)
  .output(UpdateTestGridProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
