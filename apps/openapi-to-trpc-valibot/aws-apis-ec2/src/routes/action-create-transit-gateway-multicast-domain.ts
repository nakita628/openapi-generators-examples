import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutoAcceptSharedAssociationsValueSchema,
  Igmpv2SupportValueSchema,
  StaticSourcesSupportValueSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayMulticastDomainRouter = t.router({
  getActionCreateTransitGatewayMulticastDomain: t.procedure
    .input(
      v.object({
        TransitGatewayId: v.string(),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Igmpv2Support: v.intersect([
                  Igmpv2SupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                    ),
                  ),
                ]),
                StaticSourcesSupport: v.intersect([
                  StaticSourcesSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                    ),
                  ),
                ]),
                AutoAcceptSharedAssociations: v.intersect([
                  AutoAcceptSharedAssociationsValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The options for the transit gateway multicast domain.'),
          ),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateTransitGatewayMulticastDomain'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayMulticastDomain: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTransitGatewayMulticastDomain'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
