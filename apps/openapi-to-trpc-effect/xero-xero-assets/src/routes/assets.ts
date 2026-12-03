import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssetSchema, AssetStatusQueryParamSchema, AssetsSchema } from '../components'

const t = initTRPC.create()

export const AssetsRouter = t.router({
  getAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: AssetStatusQueryParamSchema,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'AssetType',
              'AssetName',
              'AssetNumber',
              'PurchaseDate',
              'PurchasePrice',
              'DisposalDate',
              'DisposalPrice',
            ]).annotate({ jsonSchemaExamples: ['AssetName'] }),
          ),
          sortDirection: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
          filterBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Company Car'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(Schema.toStandardSchemaV1(AssetSchema))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
