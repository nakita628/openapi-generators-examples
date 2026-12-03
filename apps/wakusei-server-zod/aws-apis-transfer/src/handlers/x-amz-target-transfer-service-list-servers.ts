import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServersResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListServers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListServers',
    description:
      'Lists the file transfer protocol-enabled servers that are associated with your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
