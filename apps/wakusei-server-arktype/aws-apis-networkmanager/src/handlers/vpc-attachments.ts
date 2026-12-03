import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CreateVpcAttachmentResponseSchema,
  GetVpcAttachmentResponseSchema,
  SubnetArnSchema,
  TagSchema,
  UpdateVpcAttachmentResponseSchema,
} from '../components'

export const postVpcAttachments = os
  .route({
    method: 'POST',
    path: '/vpc-attachments',
    description: 'Creates a VPC attachment on an edge location of a core network.',
    successDescription: 'Success',
  })
  .input(
    type({
      CoreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of a core network for the VPC attachment.'),
      VpcArn: type('string')
        .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The ARN of the VPC.'),
      SubnetArns: type(SubnetArnSchema).array().describe('The subnet ARN of the VPC attachment.'),
      'Options?': type({
        'Ipv6Support?': type(BooleanSchema).and(
          type('unknown').describe('Indicates whether IPv6 is supported.'),
        ),
        'ApplianceModeSupport?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
          ),
        ),
      }).describe('Describes the VPC options.'),
      'Tags?': type(TagSchema).array().describe('The key-value tags associated with the request.'),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with the request.'),
    }),
  )
  .output(CreateVpcAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpcAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/vpc-attachments/{attachmentId}',
    description: 'Returns information about a VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(GetVpcAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVpcAttachmentsAttachmentId = os
  .route({
    method: 'PATCH',
    path: '/vpc-attachments/{attachmentId}',
    description: 'Updates a VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'AddSubnetArns?': type(SubnetArnSchema)
        .array()
        .describe('Adds a subnet ARN to the VPC attachment.'),
      'RemoveSubnetArns?': type(SubnetArnSchema)
        .array()
        .describe('Removes a subnet ARN from the attachment.'),
      'Options?': type({
        'Ipv6Support?': type(BooleanSchema).and(
          type('unknown').describe('Indicates whether IPv6 is supported.'),
        ),
        'ApplianceModeSupport?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
          ),
        ),
      }).describe('Describes the VPC options.'),
    }),
  )
  .output(UpdateVpcAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
