import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologySharedSubjectObject: t.procedure
    .input(z.object({ subject: z.string(), object: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologySubsetId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermIdGraph: t.procedure
    .input(
      z.object({
        id: z.string(),
        graph_type: z
          .enum([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ])
          .default('topology_graph')
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubgraph: t.procedure
    .input(
      z.object({
        id: z.string(),
        cnode: z.array(z.string()).exactOptional(),
        include_ancestors: z.boolean().default(true).exactOptional(),
        include_descendants: z.boolean().exactOptional(),
        relation: z.array(z.string()).default(['subClassOf', 'BFO:0000050']).exactOptional(),
        include_meta: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubsets: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
