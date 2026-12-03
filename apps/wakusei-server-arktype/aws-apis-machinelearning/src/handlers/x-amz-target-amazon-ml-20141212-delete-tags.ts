import { os } from '@orpc/server'
import { DeleteTagsInputSchema, DeleteTagsOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212DeleteTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DeleteTags',
    description:
      "<p>Deletes the specified tags associated with an ML object. After this operation is complete, you can't recover deleted tags.</p> <p>If you specify a tag that doesn't exist, Amazon ML ignores it.</p>",
    successDescription: 'Success',
  })
  .input(DeleteTagsInputSchema)
  .output(DeleteTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
