import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string'),
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'direction?': type("'INCOMING' | 'OUTGOING' | 'BOTH'"),
      'relationship_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'entail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'graph?': type("'data' | 'ontology'"),
    }),
  )
  .output(type(GraphSchema).array())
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
  .input(type({ id: type('string') }))
  .output(type(BioObjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
