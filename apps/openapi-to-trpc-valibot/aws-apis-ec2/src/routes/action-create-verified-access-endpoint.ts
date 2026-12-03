import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const ActionCreateVerifiedAccessEndpointRouter = t.router({
  getActionCreateVerifiedAccessEndpoint: t.procedure
    .input(
      v.object({
        VerifiedAccessGroupId: v.string(),
        EndpointType: v.picklist(['load-balancer', 'network-interface']),
        AttachmentType: v.literal('vpc'),
        DomainCertificateArn: v.string(),
        ApplicationDomain: v.string(),
        EndpointDomainPrefix: v.string(),
        SecurityGroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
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
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateVerifiedAccessEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessEndpoint: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateVerifiedAccessEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
