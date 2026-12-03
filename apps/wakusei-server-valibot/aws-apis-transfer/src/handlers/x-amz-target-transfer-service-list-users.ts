import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServerId: v.intersect([
        ServerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A system-assigned unique identifier for a server that has users assigned to it.',
          ),
        ),
      ]),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
