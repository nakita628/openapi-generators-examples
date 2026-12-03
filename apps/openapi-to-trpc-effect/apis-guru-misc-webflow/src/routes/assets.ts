import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssetSchema, AssetsSchema, EmptySchema, PostAssetsSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(Schema.toStandardSchemaV1(PostAssetsSchema))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAssets: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAssetsAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String, body: EmptySchema })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String,
          content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
