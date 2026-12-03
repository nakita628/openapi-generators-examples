import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAccessesResponseSchema, ServerIdSchema } from '../components'

export const postXAmzTargetTransferServiceListAccesses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListAccesses',
    description: 'Lists the details for all the accesses you have on your server.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServerId: z.intersection(
        ServerIdSchema,
        z
          .any()
          .meta({
            description:
              'A system-assigned unique identifier for a server that has users assigned to it.',
          }),
      ),
    }),
  )
  .output(ListAccessesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
