import { os } from '@orpc/server'
import { UpdateItemInputSchema, UpdateItemOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810UpdateItem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.UpdateItem',
    description:
      "<p>Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values).</p> <p>You can also return the item's attribute values in the same <code>UpdateItem</code> operation using the <code>ReturnValues</code> parameter.</p>",
    successDescription: 'Success',
  })
  .input(UpdateItemInputSchema)
  .output(UpdateItemOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
