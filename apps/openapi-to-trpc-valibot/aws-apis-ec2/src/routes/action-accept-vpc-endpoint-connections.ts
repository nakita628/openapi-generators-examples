import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VpcEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAcceptVpcEndpointConnectionsRouter = t.router({
  getActionAcceptVpcEndpointConnections: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.string(),
        VpcEndpointId: v.array(v.intersect([VpcEndpointIdSchema, v.any()])),
        Action: v.literal('AcceptVpcEndpointConnections'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptVpcEndpointConnections: t.procedure
    .input(
      v.object({
        Action: v.literal('AcceptVpcEndpointConnections'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
