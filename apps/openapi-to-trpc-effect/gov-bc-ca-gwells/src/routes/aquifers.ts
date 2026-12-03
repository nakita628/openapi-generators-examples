import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

const t = initTRPC.create()

export const aquifersRouter = t.router({
  getAquifers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aquifer_id: Schema.optionalKey(Schema.Number),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          previous: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          results: Schema.Array(AquiferSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersNames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AquiferSerializerBasicSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ aquifer_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AquiferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ aquifer_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          private: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          public: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
