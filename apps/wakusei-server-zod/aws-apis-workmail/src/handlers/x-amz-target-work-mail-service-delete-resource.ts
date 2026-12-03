import { os } from '@orpc/server'
import { DeleteResourceRequestSchema, DeleteResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDeleteResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteResource',
    description: 'Deletes the specified resource.',
    successDescription: 'Success',
  })
  .input(DeleteResourceRequestSchema)
  .output(DeleteResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
