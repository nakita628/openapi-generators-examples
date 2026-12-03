import { os } from '@orpc/server'
import * as z from 'zod'

export const getOntologySharedSubjectObject = os
  .route({
    method: 'GET',
    path: '/ontology/shared/{subject}/{object}',
    tags: ['ontology'],
    summary: 'Returns the ancestor ontology terms shared by two ontology terms',
    successDescription: 'Success',
  })
  .input(z.object({ subject: z.string(), object: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologySubsetId = os
  .route({
    method: 'GET',
    path: '/ontology/subset/{id}',
    tags: ['ontology'],
    summary: 'Returns meta data of an ontology subset (slim)',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermId = os
  .route({
    method: 'GET',
    path: '/ontology/term/{id}',
    tags: ['ontology'],
    summary: 'Returns meta data of an ontology term',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      cnode: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_ancestors: z.stringbool().default(true).exactOptional(),
      include_descendants: z.stringbool().exactOptional(),
      relation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default(['subClassOf', 'BFO:0000050'])
        .exactOptional(),
      include_meta: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
