import { os } from '@orpc/server'
import { GetRotationRequestSchema, GetRotationResultSchema } from '../components'

export const postXAmzTargetSSMContactsGetRotation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.GetRotation',
    description: 'Retrieves information about an on-call rotation.',
    successDescription: 'Success',
  })
  .input(GetRotationRequestSchema)
  .output(GetRotationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
