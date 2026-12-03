import { os } from '@orpc/server'
import { DisableRadiusRequestSchema, DisableRadiusResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DisableRadius = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DisableRadius',
    description:
      'Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
    successDescription: 'Success',
  })
  .input(DisableRadiusRequestSchema)
  .output(DisableRadiusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
