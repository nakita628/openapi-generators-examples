import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeEndpointAccessRouter = t.router({
  getActionRevokeEndpointAccess: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Account: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        VpcIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Force: v.optional(v.boolean()),
        Action: v.literal('RevokeEndpointAccess'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeEndpointAccess: t.procedure
    .input(
      v.object({ Action: v.literal('RevokeEndpointAccess'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
