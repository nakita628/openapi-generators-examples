import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, EnaSrdUdpSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachNetworkInterfaceRouter = t.router({
  getActionAttachNetworkInterface: t.procedure
    .input(
      v.object({
        DeviceIndex: v.pipe(v.number(), v.integer()),
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        NetworkInterfaceId: v.string(),
        NetworkCardIndex: v.optional(v.pipe(v.number(), v.integer())),
        EnaSrdSpecification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnaSrdEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether ENA Express is enabled for the network interface.',
                    ),
                  ),
                ]),
                EnaSrdUdpSpecification: v.intersect([
                  EnaSrdUdpSpecificationSchema,
                  v.pipe(v.any(), v.description('Configures ENA Express for UDP network traffic.')),
                ]),
              }),
            ),
            v.description(
              '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
            ),
          ),
        ),
        Action: v.literal('AttachNetworkInterface'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachNetworkInterface: t.procedure
    .input(
      v.object({ Action: v.literal('AttachNetworkInterface'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
