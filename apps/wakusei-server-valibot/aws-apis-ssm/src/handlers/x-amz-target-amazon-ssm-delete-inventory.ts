import { os } from '@orpc/server'
import { DeleteInventoryRequestSchema, DeleteInventoryResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteInventory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteInventory',
    description:
      'Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema.',
    successDescription: 'Success',
  })
  .input(DeleteInventoryRequestSchema)
  .output(DeleteInventoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
