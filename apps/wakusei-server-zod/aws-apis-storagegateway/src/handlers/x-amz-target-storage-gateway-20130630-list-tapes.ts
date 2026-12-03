import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTapesOutputSchema, TapeARNsSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListTapes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListTapes',
    description:
      "<p>Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS.</p> <p>This operation supports pagination. By default, the operation returns a maximum of up to 100 tapes. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tapes in the response. If the number of tapes returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tapes. This operation is only supported in the tape gateway type.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      TapeARNs: TapeARNsSchema.exactOptional(),
    }),
  )
  .output(ListTapesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
