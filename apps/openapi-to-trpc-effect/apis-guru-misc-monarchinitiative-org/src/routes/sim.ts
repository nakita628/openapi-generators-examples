import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
} from '../components'

const t = initTRPC.create()

export const simRouter = t.router({
  getSimCompare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_feature_set: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          metric: Schema.Literals([
            'phenodigm',
            'jaccard',
            'simGIC',
            'resnik',
            'symmetric_resnik',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('phenodigm'))),
          ref_id: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          query_id: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCompare: t.procedure
    .input(Schema.toStandardSchemaV1(CompareInputSchema))
    .output(Schema.toStandardSchemaV1(SimResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          absent_id: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SufficiencyOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimScore: t.procedure
    .input(Schema.toStandardSchemaV1(SufficiencyPostInputSchema))
    .output(Schema.toStandardSchemaV1(SufficiencyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_feature_set: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          metric: Schema.Literals([
            'phenodigm',
            'jaccard',
            'simGIC',
            'resnik',
            'symmetric_resnik',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('phenodigm'))),
          id: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          taxon: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
