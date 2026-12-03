import { os } from '@orpc/server'
import * as v from 'valibot'
import { BooleanSchema, EnaSrdUdpSpecificationSchema } from '../components'

export const getActionAttachNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=AttachNetworkInterface',
    description: 'Attaches a network interface to an instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DeviceIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceId: v.string(),
      NetworkInterfaceId: v.string(),
      NetworkCardIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=AttachNetworkInterface',
    description: 'Attaches a network interface to an instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('AttachNetworkInterface'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
