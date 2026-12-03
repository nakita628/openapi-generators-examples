import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssetSchema, AssetsSchema, EmptySchema, PostAssetsSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(PostAssetsSchema)
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAssets: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetId: t.procedure
    .input(z.object({ assetId: z.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsAssetId: t.procedure
    .input(z.object({ assetId: z.string() }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAssetsAssetId: t.procedure
    .input(z.object({ assetId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssetsAssetId: t.procedure
    .input(
      z.object({
        assetId: z.string(),
        content: z.string().min(1).exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
