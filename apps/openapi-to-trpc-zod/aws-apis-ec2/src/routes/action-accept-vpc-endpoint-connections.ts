import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VpcEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAcceptVpcEndpointConnectionsRouter = t.router({
  getActionAcceptVpcEndpointConnections: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string(),
        VpcEndpointId: z.array(z.intersection(VpcEndpointIdSchema, z.any())),
        Action: z.literal('AcceptVpcEndpointConnections'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptVpcEndpointConnections: t.procedure
    .input(
      z.object({
        Action: z.literal('AcceptVpcEndpointConnections'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
