import { os } from '@orpc/server'
import {
  DeleteRotationOverrideRequestSchema,
  DeleteRotationOverrideResultSchema,
} from '../components'

export const postXAmzTargetSSMContactsDeleteRotationOverride = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DeleteRotationOverride',
    description: 'Deletes an existing override for an on-call rotation.',
    successDescription: 'Success',
  })
  .input(DeleteRotationOverrideRequestSchema)
  .output(DeleteRotationOverrideResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
