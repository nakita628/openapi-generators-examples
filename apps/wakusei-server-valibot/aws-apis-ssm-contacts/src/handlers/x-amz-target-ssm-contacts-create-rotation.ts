import { os } from '@orpc/server'
import { CreateRotationRequestSchema, CreateRotationResultSchema } from '../components'

export const postXAmzTargetSSMContactsCreateRotation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.CreateRotation',
    description: 'Creates a rotation in an on-call schedule.',
    successDescription: 'Success',
  })
  .input(CreateRotationRequestSchema)
  .output(CreateRotationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
