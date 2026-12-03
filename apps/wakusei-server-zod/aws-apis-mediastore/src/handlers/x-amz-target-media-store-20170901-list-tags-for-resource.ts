import { os } from '@orpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
    description: 'Returns a list of the tags assigned to the specified container. ',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceInputSchema)
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
