import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetReservedNodeExchangeConfigurationOptionsRouter = t.router({
  getActionGetReservedNodeExchangeConfigurationOptions: t.procedure
    .input(
      v.object({
        ActionType: v.picklist(['restore-cluster', 'resize-cluster']),
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('GetReservedNodeExchangeConfigurationOptions'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetReservedNodeExchangeConfigurationOptions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('GetReservedNodeExchangeConfigurationOptions'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
