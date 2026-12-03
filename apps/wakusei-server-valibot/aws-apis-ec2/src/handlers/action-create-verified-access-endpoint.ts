import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  LoadBalancerArnSchema,
  NetworkInterfaceIdSchema,
  SecurityGroupIdSchema,
  TagSpecificationSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

export const getActionCreateVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVerifiedAccessEndpoint',
    description:
      'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessGroupId: v.string(),
      EndpointType: v.picklist(['load-balancer', 'network-interface']),
      AttachmentType: v.literal('vpc'),
      DomainCertificateArn: v.string(),
      ApplicationDomain: v.string(),
      EndpointDomainPrefix: v.string(),
      SecurityGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        ),
      ),
      LoadBalancerOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Protocol: v.intersect([
                VerifiedAccessEndpointProtocolSchema,
                v.pipe(v.any(), v.description('The IP protocol.')),
              ]),
              Port: v.intersect([
                VerifiedAccessEndpointPortNumberSchema,
                v.pipe(v.any(), v.description('The IP port number.')),
              ]),
              LoadBalancerArn: v.intersect([
                LoadBalancerArnSchema,
                v.pipe(v.any(), v.description('The ARN of the load balancer.')),
              ]),
              SubnetIds: v.intersect([
                CreateVerifiedAccessEndpointSubnetIdListSchema,
                v.pipe(v.any(), v.description('The IDs of the subnets.')),
              ]),
            }),
          ),
          v.description(
            'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
          ),
        ),
      ),
      NetworkInterfaceOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              NetworkInterfaceId: v.intersect([
                NetworkInterfaceIdSchema,
                v.pipe(v.any(), v.description('The ID of the network interface.')),
              ]),
              Protocol: v.intersect([
                VerifiedAccessEndpointProtocolSchema,
                v.pipe(v.any(), v.description('The IP protocol.')),
              ]),
              Port: v.intersect([
                VerifiedAccessEndpointPortNumberSchema,
                v.pipe(v.any(), v.description('The IP port number.')),
              ]),
            }),
          ),
          v.description('Options for a network interface-type endpoint.'),
        ),
      ),
      Description: v.optional(v.string()),
      PolicyDocument: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateVerifiedAccessEndpoint'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVerifiedAccessEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVerifiedAccessEndpoint',
    description:
      'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateVerifiedAccessEndpoint'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
