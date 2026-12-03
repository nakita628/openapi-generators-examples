import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CoreNetworkId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        v.description('The ID of a core network for the VPC attachment.'),
      ),
      VpcArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/),
          v.minCodePoints(0),
          v.maxCodePoints(500),
        ),
        v.description('The ARN of the VPC.'),
      ),
      SubnetArns: v.pipe(
        v.array(SubnetArnSchema),
        v.description('The subnet ARN of the VPC attachment.'),
      ),
      Options: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Ipv6Support: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Indicates whether IPv6 is supported.')),
              ]),
              ApplianceModeSupport: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes the VPC options.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('The key-value tags associated with the request.'),
        ),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The client token associated with the request.'),
        ),
      ),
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
    v.object({
      attachmentId: v.pipe(
        v.string(),
        v.regex(/^attachment-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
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
    v.object({
      attachmentId: v.pipe(
        v.string(),
        v.regex(/^attachment-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      AddSubnetArns: v.optional(
        v.pipe(v.array(SubnetArnSchema), v.description('Adds a subnet ARN to the VPC attachment.')),
      ),
      RemoveSubnetArns: v.optional(
        v.pipe(
          v.array(SubnetArnSchema),
          v.description('Removes a subnet ARN from the attachment.'),
        ),
      ),
      Options: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Ipv6Support: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Indicates whether IPv6 is supported.')),
              ]),
              ApplianceModeSupport: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes the VPC options.'),
        ),
      ),
    }),
  )
  .output(UpdateVpcAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
