import { os } from '@orpc/server'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212AddTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.AddTags',
    description:
      "Adds one or more tags to an object, up to a limit of 10. Each tag consists of a key and an optional value. If you add a tag using a key that is already associated with the ML object, <code>AddTags</code> updates the tag's value.",
    successDescription: 'Success',
  })
  .input(AddTagsInputSchema)
  .output(AddTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
