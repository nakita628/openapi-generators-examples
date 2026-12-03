import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAccessesResponseSchema, ServerIdSchema } from '../components'

export const postXAmzTargetTransferServiceListAccesses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListAccesses',
    description: 'Lists the details for all the accesses you have on your server.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServerId: type(ServerIdSchema).and(
        type('unknown').describe(
          'A system-assigned unique identifier for a server that has users assigned to it.',
        ),
      ),
    }),
  )
  .output(ListAccessesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
