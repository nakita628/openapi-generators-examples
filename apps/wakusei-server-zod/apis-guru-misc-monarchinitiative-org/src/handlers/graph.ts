import { os } from '@orpc/server'
import * as z from 'zod'
import { BioObjectSchema, GraphSchema } from '../components'

export const getGraphEdgesFromId = os
  .route({
    method: 'GET',
    path: '/graph/edges/from/{id}',
    tags: ['graph'],
    summary: 'Returns edges emanating from a given node',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      depth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      direction: z.enum(['INCOMING', 'OUTGOING', 'BOTH']).default('BOTH').exactOptional(),
      relationship_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      entail: z.stringbool().default(false).exactOptional(),
      graph: z.enum(['data', 'ontology']).default('data').exactOptional(),
    }),
  )
  .output(z.array(GraphSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGraphNodeId = os
  .route({
    method: 'GET',
    path: '/graph/node/{id}',
    tags: ['graph'],
    summary: 'Returns a graph node',
    description:
      'A node is an abstract representation of some kind of entity. The entity may be a physical thing such as a patient,\na molecular entity such as a gene or protein, or a conceptual entity such as a class from an ontology.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(BioObjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
