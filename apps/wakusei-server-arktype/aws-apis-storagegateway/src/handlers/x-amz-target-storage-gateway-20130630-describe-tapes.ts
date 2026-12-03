import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeTapesOutputSchema, GatewayARNSchema, TapeARNsSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeTapes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeTapes',
    description:
      'Returns a description of the specified Amazon Resource Name (ARN) of virtual tapes. If a <code>TapeARN</code> is not specified, returns a description of all virtual tapes associated with the specified gateway. This operation is only supported in the tape gateway type.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'Marker?': type('string'),
      GatewayARN: GatewayARNSchema,
      'TapeARNs?': type(TapeARNsSchema).and(
        type('unknown').describe(
          'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
        ),
      ),
    }),
  )
  .output(DescribeTapesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
