import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOntologySharedSubjectObject = os
  .route({
    method: 'GET',
    path: '/ontology/shared/{subject}/{object}',
    tags: ['ontology'],
    summary: 'Returns the ancestor ontology terms shared by two ontology terms',
    successDescription: 'Success',
  })
  .input(type({ subject: type('string'), object: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologySubsetId = os
  .route({
    method: 'GET',
    path: '/ontology/subset/{id}',
    tags: ['ontology'],
    summary: 'Returns meta data of an ontology subset (slim)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermId = os
  .route({
    method: 'GET',
    path: '/ontology/term/{id}',
    tags: ['ontology'],
    summary: 'Returns meta data of an ontology term',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermIdGraph = os
  .route({
    method: 'GET',
    path: '/ontology/term/{id}/graph',
    tags: ['ontology'],
    summary: 'Returns graph of an ontology term',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'graph_type?': type(
        "'topology_graph' | 'regulates_transitivity_graph' | 'neighborhood_graph' | 'neighborhood_limited_graph'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermIdSubgraph = os
  .route({
    method: 'GET',
    path: '/ontology/term/{id}/subgraph',
    tags: ['ontology'],
    summary: 'Extract a subgraph from an ontology term',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'cnode?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_ancestors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_descendants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'relation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_meta?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermIdSubsets = os
  .route({
    method: 'GET',
    path: '/ontology/term/{id}/subsets',
    tags: ['ontology'],
    summary: 'Returns subsets (slims) associated to an ontology term',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
