import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.string(),
      depth: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      direction: v.optional(v.optional(v.picklist(['INCOMING', 'OUTGOING', 'BOTH']), 'BOTH')),
      relationship_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      entail: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      graph: v.optional(v.optional(v.picklist(['data', 'ontology']), 'data')),
    }),
  )
  .output(v.array(GraphSchema))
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
  .input(v.object({ id: v.string() }))
  .output(v.array(BioObjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
