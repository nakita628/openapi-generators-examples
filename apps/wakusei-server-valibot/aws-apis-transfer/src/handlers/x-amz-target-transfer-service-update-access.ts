import { os } from '@orpc/server'
import { UpdateAccessRequestSchema, UpdateAccessResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateAccess',
    description:
      'Allows you to update parameters for the access specified in the <code>ServerID</code> and <code>ExternalID</code> parameters.',
    successDescription: 'Success',
  })
  .input(UpdateAccessRequestSchema)
  .output(UpdateAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
