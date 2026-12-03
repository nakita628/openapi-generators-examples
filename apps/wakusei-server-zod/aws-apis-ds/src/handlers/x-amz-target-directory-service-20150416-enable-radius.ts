import { os } from '@orpc/server'
import { EnableRadiusRequestSchema, EnableRadiusResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416EnableRadius = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.EnableRadius',
    description:
      'Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
    successDescription: 'Success',
  })
  .input(EnableRadiusRequestSchema)
  .output(EnableRadiusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
