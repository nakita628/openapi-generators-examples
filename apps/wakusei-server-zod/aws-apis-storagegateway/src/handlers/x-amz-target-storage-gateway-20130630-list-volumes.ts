import { os } from '@orpc/server'
import * as z from 'zod'
import { GatewayARNSchema, ListVolumesOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListVolumes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListVolumes',
    description:
      '<p>Lists the iSCSI stored volumes of a gateway. Results are sorted by volume ARN. The response includes only the volume ARNs. If you want additional volume information, use the <a>DescribeStorediSCSIVolumes</a> or the <a>DescribeCachediSCSIVolumes</a> API.</p> <p>The operation supports pagination. By default, the operation returns a maximum of up to 100 volumes. You can optionally specify the <code>Limit</code> field in the body to limit the number of volumes in the response. If the number of volumes returned in the response is truncated, the response includes a Marker field. You can use this Marker value in your subsequent request to retrieve the next set of volumes. This operation is only supported in the cached volume and stored volume gateway types.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      GatewayARN: GatewayARNSchema.exactOptional(),
    }),
  )
  .output(ListVolumesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
