import { os } from '@orpc/server'
import {
  CreateLocationFsxWindowsRequestSchema,
  CreateLocationFsxWindowsResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceCreateLocationFsxWindows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
    description: 'Creates an endpoint for an Amazon FSx for Windows File Server file system.',
    successDescription: 'Success',
  })
  .input(CreateLocationFsxWindowsRequestSchema)
  .output(CreateLocationFsxWindowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
