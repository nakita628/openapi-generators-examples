import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeVTLDevicesOutputSchema,
  GatewayARNSchema,
  VTLDeviceARNsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeVTLDevicesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeVTLDevices: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
        GatewayARN: GatewayARNSchema,
        VTLDeviceARNs: v.optional(
          v.intersect([
            VTLDeviceARNsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeVTLDevicesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
