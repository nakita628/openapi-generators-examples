import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssetAddressesSchema,
  AssetHistorySchema,
  AssetPolicySchema,
  AssetSchema,
  AssetTransactionsSchema,
  AssetTxsSchema,
  AssetUtxoContentSchema,
  AssetsSchema,
} from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAsset: t.procedure
    .input(v.object({ asset: v.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetHistory: t.procedure
    .input(
      v.object({
        asset: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AssetHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetTxs: t.procedure
    .input(
      v.object({
        asset: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AssetTxsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetTransactions: t.procedure
    .input(
      v.object({
        asset: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(AssetTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetAddresses: t.procedure
    .input(
      v.object({
        asset: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AssetAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetUtxos: t.procedure
    .input(
      v.object({
        asset: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(AssetUtxoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsPolicyPolicyId: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AssetPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
