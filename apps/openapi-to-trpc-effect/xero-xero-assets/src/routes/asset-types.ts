import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssetTypeSchema } from '../components'

const t = initTRPC.create()

export const AssetTypesRouter = t.router({
  getAssetTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetTypes: t.procedure
    .input(Schema.toStandardSchemaV1(AssetTypeSchema))
    .output(Schema.toStandardSchemaV1(AssetTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
