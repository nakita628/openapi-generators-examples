import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessEndpointRouter = t.router({
  getActionModifyVerifiedAccessEndpoint: t.procedure
    .input(
      z.object({
        VerifiedAccessEndpointId: z.string(),
        VerifiedAccessGroupId: z.string().exactOptional(),
        LoadBalancerOptions: z
          .object({
            SubnetIds: z
              .intersection(
                ModifyVerifiedAccessEndpointSubnetIdListSchema,
                z.any().meta({ description: 'The IDs of the subnets.' }),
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
          .meta({
            description:
              'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
          })
          .exactOptional(),
        NetworkInterfaceOptions: z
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
          })
          .meta({ description: 'Options for a network-interface type Verified Access endpoint.' })
          .exactOptional(),
        Description: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessEndpoint: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
