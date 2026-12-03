import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListConnectorsResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListConnectors',
    description: 'Lists the connectors for the specified Region.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
