import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, EnaSrdUdpSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachNetworkInterfaceRouter = t.router({
  getActionAttachNetworkInterface: t.procedure
    .input(
      z.object({
        DeviceIndex: z.int(),
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        NetworkInterfaceId: z.string(),
        NetworkCardIndex: z.int().exactOptional(),
        EnaSrdSpecification: z
          .object({
            EnaSrdEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether ENA Express is enabled for the network interface.',
                  }),
              )
              .exactOptional(),
            EnaSrdUdpSpecification: z
              .intersection(
                EnaSrdUdpSpecificationSchema,
                z.any().meta({ description: 'Configures ENA Express for UDP network traffic.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
          })
          .exactOptional(),
        Action: z.literal('AttachNetworkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachNetworkInterface: t.procedure
    .input(
      z.object({ Action: z.literal('AttachNetworkInterface'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
