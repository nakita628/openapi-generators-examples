import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BioObjectSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const graphRouter = t.router({
  getGraphEdgesFromId: t.procedure
    .input(
      z.object({
        id: z.string(),
        depth: z.int().default(1).exactOptional(),
        direction: z.enum(['INCOMING', 'OUTGOING', 'BOTH']).default('BOTH').exactOptional(),
        relationship_type: z.array(z.string()).exactOptional(),
        entail: z.boolean().default(false).exactOptional(),
        graph: z.enum(['data', 'ontology']).default('data').exactOptional(),
      }),
    )
    .output(z.array(GraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGraphNodeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(BioObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
