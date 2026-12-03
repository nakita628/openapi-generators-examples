import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BioObjectSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const graphRouter = t.router({
  getGraphEdgesFromId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          depth: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          direction: Schema.Literals(['INCOMING', 'OUTGOING', 'BOTH']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BOTH')),
          ),
          relationship_type: Schema.optionalKey(Schema.Array(Schema.String)),
          entail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          graph: Schema.Literals(['data', 'ontology']).pipe(
            Schema.withDecodingDefault(Effect.succeed('data')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GraphSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGraphNodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BioObjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
