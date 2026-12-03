import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssetIdSchema, SignedAssetUrlSchema, UploadedAssetSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  postAssets: t.procedure.output(Schema.toStandardSchemaV1(UploadedAssetSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAssetsAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetIdSignedUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema })))
    .output(Schema.toStandardSchemaV1(SignedAssetUrlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
