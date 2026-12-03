import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAsset: t.procedure
    .input(z.object({ asset: z.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetHistory: t.procedure
    .input(
      z.object({
        asset: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetTxs: t.procedure
    .input(
      z.object({
        asset: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetTxsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetTransactions: t.procedure
    .input(
      z.object({
        asset: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AssetTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetAddresses: t.procedure
    .input(
      z.object({
        asset: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetUtxos: t.procedure
    .input(
      z.object({
        asset: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AssetUtxoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsPolicyPolicyId: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
