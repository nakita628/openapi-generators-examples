import { os } from '@orpc/server'
import { CreateTapesInputSchema, CreateTapesOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630CreateTapes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.CreateTapes',
    description:
      '<p>Creates one or more virtual tapes. You write data to the virtual tapes and then archive the tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create virtual tapes. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateTapesInputSchema)
  .output(CreateTapesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
