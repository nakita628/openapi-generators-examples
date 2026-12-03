import { os } from '@orpc/server'
import { DeleteRotationRequestSchema, DeleteRotationResultSchema } from '../components'

export const postXAmzTargetSSMContactsDeleteRotation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DeleteRotation',
    description:
      'Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule, this operation deletes it from all of them.',
    successDescription: 'Success',
  })
  .input(DeleteRotationRequestSchema)
  .output(DeleteRotationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
