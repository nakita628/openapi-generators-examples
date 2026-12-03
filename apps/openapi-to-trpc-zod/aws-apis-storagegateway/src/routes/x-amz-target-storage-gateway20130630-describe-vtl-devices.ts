import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeVTLDevicesOutputSchema,
  GatewayARNSchema,
  VTLDeviceARNsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeVTLDevicesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeVTLDevices: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
