import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  ListCatalogsResponseSchema,
  SecurablePropertiesMapSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_token: Schema.optionalKey(Schema.String),
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCatalogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCatalogSchema))
    .output(Schema.toStandardSchemaV1(CatalogInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the new owner. The user must already exist.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-provided free-form text description.' }),
          ),
          properties: Schema.optionalKey(SecurablePropertiesMapSchema),
          new_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the catalog.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
