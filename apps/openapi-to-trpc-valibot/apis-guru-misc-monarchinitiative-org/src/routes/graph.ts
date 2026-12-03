import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BioObjectSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const graphRouter = t.router({
  getGraphEdgesFromId: t.procedure
    .input(
      v.object({
        id: v.string(),
        depth: v.optional(v.pipe(v.number(), v.integer()), 1),
        direction: v.optional(v.picklist(['INCOMING', 'OUTGOING', 'BOTH']), 'BOTH'),
        relationship_type: v.optional(v.array(v.string())),
        entail: v.optional(v.boolean(), false),
        graph: v.optional(v.picklist(['data', 'ontology']), 'data'),
      }),
    )
    .output(v.array(GraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGraphNodeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(BioObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
