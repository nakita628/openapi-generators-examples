import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessEndpointRouter = t.router({
  getActionModifyVerifiedAccessEndpoint: t.procedure
    .input(
      v.object({
        VerifiedAccessEndpointId: v.string(),
        VerifiedAccessGroupId: v.optional(v.string()),
        LoadBalancerOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  ModifyVerifiedAccessEndpointSubnetIdListSchema,
                  v.pipe(v.any(), v.description('The IDs of the subnets.')),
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
            v.description(
              'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
            ),
          ),
        ),
        NetworkInterfaceOptions: v.optional(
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
              }),
            ),
            v.description('Options for a network-interface type Verified Access endpoint.'),
          ),
        ),
        Description: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVerifiedAccessEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessEndpoint: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVerifiedAccessEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
