import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroundhogSchema, PredictionSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _links: Schema.optionalKey(
            Schema.Struct({
              groundhog: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
              groundhogs: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
              predictions: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
              self: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
              spec: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
            }),
          ),
          message: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groundhogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Canada or USA'] }),
          ),
          isGroundhog: Schema.optionalKey(Schema.Literals(['1', '0', 'true', 'false'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groundhogs: Schema.optionalKey(Schema.Array(GroundhogSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroundhogsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ groundhog: Schema.optionalKey(GroundhogSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Predictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1886)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ predictions: Schema.optionalKey(Schema.Array(PredictionSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
