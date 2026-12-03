import { os } from '@orpc/server'
import {
  DeleteMailboxPermissionsRequestSchema,
  DeleteMailboxPermissionsResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteMailboxPermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
    description: 'Deletes permissions granted to a member (user or group).',
    successDescription: 'Success',
  })
  .input(DeleteMailboxPermissionsRequestSchema)
  .output(DeleteMailboxPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
