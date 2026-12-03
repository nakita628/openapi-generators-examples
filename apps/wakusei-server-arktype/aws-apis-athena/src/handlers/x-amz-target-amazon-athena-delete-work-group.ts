import { os } from '@orpc/server'
import { DeleteWorkGroupInputSchema, DeleteWorkGroupOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaDeleteWorkGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
    description:
      'Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.',
    successDescription: 'Success',
  })
  .input(DeleteWorkGroupInputSchema)
  .output(DeleteWorkGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
