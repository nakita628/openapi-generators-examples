import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologySharedSubjectObject: t.procedure
    .input(v.object({ subject: v.string(), object: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologySubsetId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermIdGraph: t.procedure
    .input(
      v.object({
        id: v.string(),
        graph_type: v.optional(
          v.picklist([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ]),
          'topology_graph',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubgraph: t.procedure
    .input(
      v.object({
        id: v.string(),
        cnode: v.optional(v.array(v.string())),
        include_ancestors: v.optional(v.boolean(), true),
        include_descendants: v.optional(v.boolean()),
        relation: v.optional(v.array(v.string()), ['subClassOf', 'BFO:0000050']),
        include_meta: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubsets: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
