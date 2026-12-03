import { os } from '@orpc/server'
import { DeleteContainerInputSchema, DeleteContainerOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901DeleteContainer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
    description:
      'Deletes the specified container. Before you make a <code>DeleteContainer</code> request, delete any objects in the container or in any folders in the container. You can delete only empty containers. ',
    successDescription: 'Success',
  })
  .input(DeleteContainerInputSchema)
  .output(DeleteContainerOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
