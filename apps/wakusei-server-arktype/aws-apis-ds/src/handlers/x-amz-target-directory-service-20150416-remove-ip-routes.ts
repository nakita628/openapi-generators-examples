import { os } from '@orpc/server'
import { RemoveIpRoutesRequestSchema, RemoveIpRoutesResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416RemoveIpRoutes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes',
    description: 'Removes IP address blocks from a directory.',
    successDescription: 'Success',
  })
  .input(RemoveIpRoutesRequestSchema)
  .output(RemoveIpRoutesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
