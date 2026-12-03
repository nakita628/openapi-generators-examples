import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListServersResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListServers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListServers',
    description:
      'Lists the file transfer protocol-enabled servers that are associated with your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
