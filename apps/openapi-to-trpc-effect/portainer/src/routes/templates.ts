import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TemplatesFileResponseSchema, TemplatesListResponseSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(TemplatesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TemplatesFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String,
          chart: Schema.optionalKey(Schema.String),
          useCache: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelmCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.optionalKey(Schema.String),
          chart: Schema.String,
          version: Schema.optionalKey(Schema.String),
          command: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
