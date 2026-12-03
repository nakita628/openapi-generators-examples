import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListConnectorsResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListConnectors',
    description: 'Lists the connectors for the specified Region.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
