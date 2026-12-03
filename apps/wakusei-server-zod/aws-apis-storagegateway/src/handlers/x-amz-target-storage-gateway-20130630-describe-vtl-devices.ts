import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeVTLDevicesOutputSchema,
  GatewayARNSchema,
  VTLDeviceARNsSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeVTLDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices',
    description:
      '<p>Returns a description of virtual tape library (VTL) devices for the specified tape gateway. In the response, Storage Gateway returns VTL device information.</p> <p>This operation is only supported in the tape gateway type.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      GatewayARN: GatewayARNSchema,
      VTLDeviceARNs: z
        .intersection(
          VTLDeviceARNsSchema,
          z
            .any()
            .meta({
              description:
                '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeVTLDevicesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
