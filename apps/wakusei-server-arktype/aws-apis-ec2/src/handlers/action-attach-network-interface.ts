import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema, EnaSrdUdpSpecificationSchema } from '../components'

export const getActionAttachNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=AttachNetworkInterface',
    description: 'Attaches a network interface to an instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceIndex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InstanceId: type('string'),
      NetworkInterfaceId: type('string'),
      'NetworkCardIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EnaSrdSpecification?': type({
        'EnaSrdEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether ENA Express is enabled for the network interface.',
          ),
        ),
        'EnaSrdUdpSpecification?': type(EnaSrdUdpSpecificationSchema).and(
          type('unknown').describe('Configures ENA Express for UDP network traffic.'),
        ),
      }).describe(
        '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
      ),
      Action: type("'AttachNetworkInterface'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'AttachNetworkInterface'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
