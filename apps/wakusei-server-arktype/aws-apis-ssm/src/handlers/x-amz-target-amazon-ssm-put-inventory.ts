import { os } from '@orpc/server'
import { PutInventoryRequestSchema, PutInventoryResultSchema } from '../components'

export const postXAmzTargetAmazonSSMPutInventory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.PutInventory',
    description:
      "Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist.",
    successDescription: 'Success',
  })
  .input(PutInventoryRequestSchema)
  .output(PutInventoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
