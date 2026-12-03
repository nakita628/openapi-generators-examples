import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DynamicRoutingValueSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayPeeringAttachmentRouter = t.router({
  getActionCreateTransitGatewayPeeringAttachment: t.procedure
    .input(
      v.object({
        TransitGatewayId: v.string(),
        PeerTransitGatewayId: v.string(),
        PeerAccountId: v.string(),
        PeerRegion: v.string(),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DynamicRouting: v.intersect([
                  DynamicRoutingValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Indicates whether dynamic routing is enabled or disabled.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
            ),
          ),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateTransitGatewayPeeringAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayPeeringAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTransitGatewayPeeringAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
