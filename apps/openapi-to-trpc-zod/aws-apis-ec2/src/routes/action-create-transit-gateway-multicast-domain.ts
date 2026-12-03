import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        TransitGatewayId: z.string(),
        Options: z
          .object({
            Igmpv2Support: z
              .intersection(
                Igmpv2SupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                  }),
              )
              .exactOptional(),
            StaticSourcesSupport: z
              .intersection(
                StaticSourcesSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                  }),
              )
              .exactOptional(),
            AutoAcceptSharedAssociations: z
              .intersection(
                AutoAcceptSharedAssociationsValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The options for the transit gateway multicast domain.' })
          .exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayMulticastDomain'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayMulticastDomain: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayMulticastDomain'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
