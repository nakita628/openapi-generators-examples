import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const bioentitysetRouter = t.router({
  getBioentitysetAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          background: Schema.optionalKey(Schema.Array(Schema.String)),
          object_category: Schema.optionalKey(Schema.String),
          object_slim: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetDescriptorCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          background: Schema.optionalKey(Schema.Array(Schema.String)),
          object_category: Schema.optionalKey(Schema.String),
          object_slim: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          background: Schema.optionalKey(Schema.Array(Schema.String)),
          object_category: Schema.optionalKey(Schema.String),
          object_slim: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetHomologs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subject: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetOverrepresentation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_category: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          background: Schema.optionalKey(Schema.Array(Schema.String)),
          subject_category: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('gene'))),
          max_p_value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0.05'))),
          ontology: Schema.optionalKey(Schema.String),
          taxon: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerAnatomy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.Array(Schema.String),
          slim: Schema.Array(Schema.String),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerFunction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationship_type: Schema.Literals(['involved_in', 'acts_upstream_of_or_within']).pipe(
            Schema.withDecodingDefault(Effect.succeed('acts_upstream_of_or_within')),
          ),
          subject: Schema.Array(Schema.String),
          slim: Schema.Array(Schema.String),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerPhenotype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.Array(Schema.String),
          slim: Schema.Array(Schema.String),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
