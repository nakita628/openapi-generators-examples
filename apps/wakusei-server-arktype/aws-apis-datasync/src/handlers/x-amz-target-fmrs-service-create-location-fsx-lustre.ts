import { os } from '@orpc/server'
import {
  CreateLocationFsxLustreRequestSchema,
  CreateLocationFsxLustreResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceCreateLocationFsxLustre = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
    description: 'Creates an endpoint for an Amazon FSx for Lustre file system.',
    successDescription: 'Success',
  })
  .input(CreateLocationFsxLustreRequestSchema)
  .output(CreateLocationFsxLustreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
