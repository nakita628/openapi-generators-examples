import { os } from '@orpc/server'
import * as z from 'zod'
import { ListUsersResponseSchema, ServerIdSchema } from '../components'

export const postXAmzTargetTransferServiceListUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListUsers',
    description:
      'Lists the users for a file transfer protocol-enabled server that you specify by passing the <code>ServerId</code> parameter.',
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
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
