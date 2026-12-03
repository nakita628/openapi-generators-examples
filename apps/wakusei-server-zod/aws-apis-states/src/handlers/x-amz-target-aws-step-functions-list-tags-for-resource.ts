import { os } from '@orpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
    description:
      '<p>List tags for a given resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceInputSchema)
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
