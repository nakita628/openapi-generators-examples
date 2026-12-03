import { os } from '@orpc/server'
import { DeleteActivationRequestSchema, DeleteActivationResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteActivation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteActivation',
    description:
      "Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes.",
    successDescription: 'Success',
  })
  .input(DeleteActivationRequestSchema)
  .output(DeleteActivationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
