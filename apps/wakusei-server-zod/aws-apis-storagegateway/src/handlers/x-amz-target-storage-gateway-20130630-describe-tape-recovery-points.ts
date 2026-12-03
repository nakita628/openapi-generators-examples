import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeTapeRecoveryPointsOutputSchema, GatewayARNSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
    description:
      '<p>Returns a list of virtual tape recovery points that are available for the specified tape gateway.</p> <p>A recovery point is a point-in-time view of a virtual tape at which all the data on the virtual tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway. This operation is only supported in the tape gateway type.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      GatewayARN: GatewayARNSchema,
    }),
  )
  .output(DescribeTapeRecoveryPointsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
