import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssetIdSchema, SignedAssetUrlSchema, UploadedAssetSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  postAssets: t.procedure.output(UploadedAssetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAssetsAssetId: t.procedure.input(v.object({ assetId: AssetIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAssetsAssetIdSignedUrl: t.procedure
    .input(v.object({ assetId: AssetIdSchema }))
    .output(SignedAssetUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
