import { os } from '@orpc/server'
import { UpdateRotationRequestSchema, UpdateRotationResultSchema } from '../components'

export const postXAmzTargetSSMContactsUpdateRotation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.UpdateRotation',
    description: 'Updates the information specified for an on-call rotation.',
    successDescription: 'Success',
  })
  .input(UpdateRotationRequestSchema)
  .output(UpdateRotationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
