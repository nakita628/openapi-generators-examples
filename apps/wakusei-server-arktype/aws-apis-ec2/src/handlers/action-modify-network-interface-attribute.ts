import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  EnaSrdUdpSpecificationSchema,
  NetworkInterfaceAttachmentIdSchema,
  SecurityGroupIdSchema,
  StringSchema,
} from '../components'

export const getActionModifyNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyNetworkInterfaceAttribute',
    description:
      'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Attachment?': type({
        'AttachmentId?': type(NetworkInterfaceAttachmentIdSchema).and(
          type('unknown').describe('The ID of the network interface attachment.'),
        ),
        'DeleteOnTermination?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether the network interface is deleted when the instance is terminated.',
          ),
        ),
      }).describe('Describes an attachment change.'),
      'Description?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'SecurityGroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      NetworkInterfaceId: type('string'),
      'SourceDestCheck?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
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
      Action: type("'ModifyNetworkInterfaceAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyNetworkInterfaceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyNetworkInterfaceAttribute',
    description:
      'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyNetworkInterfaceAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
