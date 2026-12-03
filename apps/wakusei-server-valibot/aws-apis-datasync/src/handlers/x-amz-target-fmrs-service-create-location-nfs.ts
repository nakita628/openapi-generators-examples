import { os } from '@orpc/server'
import { CreateLocationNfsRequestSchema, CreateLocationNfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCreateLocationNfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationNfs',
    description:
      'Defines a file system on a Network File System (NFS) server that can be read from or written to.',
    successDescription: 'Success',
  })
  .input(CreateLocationNfsRequestSchema)
  .output(CreateLocationNfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
