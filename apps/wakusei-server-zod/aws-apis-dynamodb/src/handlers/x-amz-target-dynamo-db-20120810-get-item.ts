import { os } from '@orpc/server'
import { GetItemInputSchema, GetItemOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810GetItem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.GetItem',
    description:
      '<p>The <code>GetItem</code> operation returns a set of attributes for the item with the given primary key. If there is no matching item, <code>GetItem</code> does not return any data and there will be no <code>Item</code> element in the response.</p> <p> <code>GetItem</code> provides an eventually consistent read by default. If your application requires a strongly consistent read, set <code>ConsistentRead</code> to <code>true</code>. Although a strongly consistent read might take more time than an eventually consistent read, it always returns the last updated value.</p>',
    successDescription: 'Success',
  })
  .input(GetItemInputSchema)
  .output(GetItemOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
