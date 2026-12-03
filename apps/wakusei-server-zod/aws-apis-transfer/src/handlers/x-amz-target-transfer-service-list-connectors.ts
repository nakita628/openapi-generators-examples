import { os } from '@orpc/server'
import * as z from 'zod'
import { ListConnectorsResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListConnectors',
    description: 'Lists the connectors for the specified Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
