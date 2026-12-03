import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProtocolValueSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayConnectRouter = t.router({
  getActionCreateTransitGatewayConnect: t.procedure
    .input(
      z.object({
        TransportTransitGatewayAttachmentId: z.string(),
        Options: z
          .object({
            Protocol: z.intersection(
              ProtocolValueSchema,
              z.any().meta({ description: 'The tunnel protocol.' }),
            ),
          })
          .meta({ description: 'The options for a Connect attachment.' }),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayConnect'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayConnect: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayConnect'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
