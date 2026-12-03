import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAccessesResponseSchema, ServerIdSchema } from '../components'

export const postXAmzTargetTransferServiceListAccesses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListAccesses',
    description: 'Lists the details for all the accesses you have on your server.',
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
  .output(ListAccessesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
