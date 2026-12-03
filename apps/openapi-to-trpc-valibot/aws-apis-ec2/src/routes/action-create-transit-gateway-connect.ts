import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProtocolValueSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayConnectRouter = t.router({
  getActionCreateTransitGatewayConnect: t.procedure
    .input(
      v.object({
        TransportTransitGatewayAttachmentId: v.string(),
        Options: v.pipe(
          v.object({
            Protocol: v.intersect([
              ProtocolValueSchema,
              v.pipe(v.any(), v.description('The tunnel protocol.')),
            ]),
          }),
          v.description('The options for a Connect attachment.'),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateTransitGatewayConnect'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayConnect: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTransitGatewayConnect'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
