import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologySharedSubjectObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ subject: Schema.String, object: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologySubsetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          graph_type: Schema.Literals([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('topology_graph'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubgraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cnode: Schema.optionalKey(Schema.Array(Schema.String)),
          include_ancestors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_descendants: Schema.optionalKey(Schema.Boolean),
          relation: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['subClassOf', 'BFO:0000050'])),
          ),
          include_meta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubsets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
