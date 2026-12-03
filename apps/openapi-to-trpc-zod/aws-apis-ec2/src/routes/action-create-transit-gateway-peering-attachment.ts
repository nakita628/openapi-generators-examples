import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DynamicRoutingValueSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayPeeringAttachmentRouter = t.router({
  getActionCreateTransitGatewayPeeringAttachment: t.procedure
    .input(
      z.object({
        TransitGatewayId: z.string(),
        PeerTransitGatewayId: z.string(),
        PeerAccountId: z.string(),
        PeerRegion: z.string(),
        Options: z
          .object({
            DynamicRouting: z
              .intersection(
                DynamicRoutingValueSchema,
                z
                  .any()
                  .meta({
                    description: 'Indicates whether dynamic routing is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
          })
          .exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayPeeringAttachment'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayPeeringAttachment: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayPeeringAttachment'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
