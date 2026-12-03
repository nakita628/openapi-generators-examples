import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EntityAnnotationResultSchema } from '../components'

const t = initTRPC.create()

export const nlpRouter = t.router({
  getNlpAnnotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(Schema.String),
          include_category: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_category: Schema.optionalKey(Schema.Array(Schema.String)),
          min_length: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('4'))),
          longest_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_abbreviation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_acronym: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_numbers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(Schema.String),
          include_category: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_category: Schema.optionalKey(Schema.Array(Schema.String)),
          min_length: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('4'))),
          longest_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_abbreviation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_acronym: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_numbers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlpAnnotateEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(Schema.String),
          include_category: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_category: Schema.optionalKey(Schema.Array(Schema.String)),
          min_length: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('4'))),
          longest_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_abbreviation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_acronym: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_numbers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityAnnotationResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotateEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(Schema.String),
          include_category: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_category: Schema.optionalKey(Schema.Array(Schema.String)),
          min_length: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('4'))),
          longest_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_abbreviation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_acronym: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_numbers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityAnnotationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
