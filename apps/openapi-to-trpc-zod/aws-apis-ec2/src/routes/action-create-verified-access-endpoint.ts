import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        VerifiedAccessGroupId: z.string(),
        EndpointType: z.enum(['load-balancer', 'network-interface']),
        AttachmentType: z.literal('vpc'),
        DomainCertificateArn: z.string(),
        ApplicationDomain: z.string(),
        EndpointDomainPrefix: z.string(),
        SecurityGroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())).exactOptional(),
        LoadBalancerOptions: z
          .object({
            Protocol: z
              .intersection(
                VerifiedAccessEndpointProtocolSchema,
                z.any().meta({ description: 'The IP protocol.' }),
              )
              .exactOptional(),
            Port: z
              .intersection(
                VerifiedAccessEndpointPortNumberSchema,
                z.any().meta({ description: 'The IP port number.' }),
              )
              .exactOptional(),
            LoadBalancerArn: z
              .intersection(
                LoadBalancerArnSchema,
                z.any().meta({ description: 'The ARN of the load balancer.' }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                CreateVerifiedAccessEndpointSubnetIdListSchema,
                z.any().meta({ description: 'The IDs of the subnets.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
          })
          .exactOptional(),
        NetworkInterfaceOptions: z
          .object({
            NetworkInterfaceId: z
              .intersection(
                NetworkInterfaceIdSchema,
                z.any().meta({ description: 'The ID of the network interface.' }),
              )
              .exactOptional(),
            Protocol: z
              .intersection(
                VerifiedAccessEndpointProtocolSchema,
                z.any().meta({ description: 'The IP protocol.' }),
              )
              .exactOptional(),
            Port: z
              .intersection(
                VerifiedAccessEndpointPortNumberSchema,
                z.any().meta({ description: 'The IP port number.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options for a network interface-type endpoint.' })
          .exactOptional(),
        Description: z.string().exactOptional(),
        PolicyDocument: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateVerifiedAccessEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessEndpoint: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateVerifiedAccessEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
