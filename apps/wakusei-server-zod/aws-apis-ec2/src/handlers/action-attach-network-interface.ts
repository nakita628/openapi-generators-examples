import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, EnaSrdUdpSpecificationSchema } from '../components'

export const getActionAttachNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=AttachNetworkInterface',
    description: 'Attaches a network interface to an instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      DryRun: z.stringbool().exactOptional(),
      InstanceId: z.string(),
      NetworkInterfaceId: z.string(),
      NetworkCardIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=AttachNetworkInterface',
    description: 'Attaches a network interface to an instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('AttachNetworkInterface'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
