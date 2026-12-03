import { os } from '@orpc/server'
import {
  PutMailboxPermissionsRequestSchema,
  PutMailboxPermissionsResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServicePutMailboxPermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
    description:
      'Sets permissions for a user, group, or resource. This replaces any pre-existing permissions.',
    successDescription: 'Success',
  })
  .input(PutMailboxPermissionsRequestSchema)
  .output(PutMailboxPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
