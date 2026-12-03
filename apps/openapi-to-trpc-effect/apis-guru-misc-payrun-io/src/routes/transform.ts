import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransformDefinitionSchema } from '../components'

const t = initTRPC.create()

export const TransformRouter = t.router({
  getTransformTransformDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ TransformDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransformDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransformDefinitionId: Schema.String,
          TransformDefinition: Schema.optionalKey(
            Schema.Struct({
              Active: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The transform definitions' active" }),
              ),
              ContentType: Schema.optionalKey(
                Schema.String.annotate({ description: "The transform definitions' content type" }),
              ),
              Definition: Schema.optionalKey(
                Schema.String.annotate({ description: "The transform definitions' definition" }),
              ),
              DefinitionType: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The transform definitions' definition type",
                }),
              ),
              Readonly: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The transform definitions' readonly" }),
              ),
              SupportedReports: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The transform definitions' supported reports",
                }),
              ),
              TaxYear: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The transform definitions' tax year",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The transform definitions' title" }),
              ),
              Version: Schema.optionalKey(
                Schema.String.annotate({ description: "The transform definitions' version" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ TransformDefinitionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
