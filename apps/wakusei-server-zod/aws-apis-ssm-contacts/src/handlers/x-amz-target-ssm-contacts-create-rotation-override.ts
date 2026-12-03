import { os } from '@orpc/server'
import {
  CreateRotationOverrideRequestSchema,
  CreateRotationOverrideResultSchema,
} from '../components'

export const postXAmzTargetSSMContactsCreateRotationOverride = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
    description: 'Creates an override for a rotation in an on-call schedule.',
    successDescription: 'Success',
  })
  .input(CreateRotationOverrideRequestSchema)
  .output(CreateRotationOverrideResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
