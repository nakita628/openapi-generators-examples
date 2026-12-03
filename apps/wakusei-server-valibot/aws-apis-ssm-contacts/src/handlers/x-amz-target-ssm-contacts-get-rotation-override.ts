import { os } from '@orpc/server'
import { GetRotationOverrideRequestSchema, GetRotationOverrideResultSchema } from '../components'

export const postXAmzTargetSSMContactsGetRotationOverride = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.GetRotationOverride',
    description: 'Retrieves information about an override to an on-call rotation.',
    successDescription: 'Success',
  })
  .input(GetRotationOverrideRequestSchema)
  .output(GetRotationOverrideResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
