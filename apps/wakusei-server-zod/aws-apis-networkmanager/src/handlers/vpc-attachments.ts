import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CoreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .meta({ description: 'The ID of a core network for the VPC attachment.' }),
      VpcArn: z
        .string()
        .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
        .min(0)
        .max(500)
        .meta({ description: 'The ARN of the VPC.' }),
      SubnetArns: z
        .array(SubnetArnSchema)
        .meta({ description: 'The subnet ARN of the VPC attachment.' }),
      Options: z
        .object({
          Ipv6Support: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
            )
            .exactOptional(),
          ApplianceModeSupport: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the VPC options.' })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The key-value tags associated with the request.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with the request.' })
        .exactOptional(),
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
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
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
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      AddSubnetArns: z
        .array(SubnetArnSchema)
        .meta({ description: 'Adds a subnet ARN to the VPC attachment.' })
        .exactOptional(),
      RemoveSubnetArns: z
        .array(SubnetArnSchema)
        .meta({ description: 'Removes a subnet ARN from the attachment.' })
        .exactOptional(),
      Options: z
        .object({
          Ipv6Support: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
            )
            .exactOptional(),
          ApplianceModeSupport: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the VPC options.' })
        .exactOptional(),
    }),
  )
  .output(UpdateVpcAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
