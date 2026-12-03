import { os } from '@orpc/server'
import { UpdateRadiusRequestSchema, UpdateRadiusResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416UpdateRadius = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UpdateRadius',
    description:
      'Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD Connector or Microsoft AD directory.',
    successDescription: 'Success',
  })
  .input(UpdateRadiusRequestSchema)
  .output(UpdateRadiusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
