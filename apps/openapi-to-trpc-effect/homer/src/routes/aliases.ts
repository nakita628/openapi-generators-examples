import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[alias]': Schema.optionalKey(Schema.String),
          'filter[ip]': Schema.optionalKey(Schema.String),
          'filter[capture_id]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AliasListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliases: t.procedure
    .input(Schema.toStandardSchemaV1(AliasStructSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesAliasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliasId: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          guid: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mask: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Boolean),
          custom_image: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional image URL shown with this alias in the UI / enriched rows',
            }),
          ),
          tag1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free-form tag (e.g. device type)' }),
          ),
          tag2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free-form tag (e.g. OS)' }),
          ),
          tag3: Schema.optionalKey(Schema.String),
          tag4: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesAliasId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ aliasId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
