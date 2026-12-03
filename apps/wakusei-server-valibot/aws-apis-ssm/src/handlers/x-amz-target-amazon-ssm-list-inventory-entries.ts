import { os } from '@orpc/server'
import { ListInventoryEntriesRequestSchema, ListInventoryEntriesResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListInventoryEntries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
    description: 'A list of inventory items returned by the request.',
    successDescription: 'Success',
  })
  .input(ListInventoryEntriesRequestSchema)
  .output(ListInventoryEntriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
