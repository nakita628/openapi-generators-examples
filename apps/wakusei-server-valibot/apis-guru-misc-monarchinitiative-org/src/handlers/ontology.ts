import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOntologySharedSubjectObject = os
  .route({
    method: 'GET',
    path: '/ontology/shared/{subject}/{object}',
    tags: ['ontology'],
    summary: 'Returns the ancestor ontology terms shared by two ontology terms',
    successDescription: 'Success',
  })
  .input(v.object({ subject: v.string(), object: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologySubsetId = os
  .route({
    method: 'GET',
    path: '/ontology/subset/{id}',
    tags: ['ontology'],
    summary: 'Returns meta data of an ontology subset (slim)',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermId = os
  .route({
    method: 'GET',
    path: '/ontology/term/{id}',
    tags: ['ontology'],
    summary: 'Returns meta data of an ontology term',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      graph_type: v.optional(
        v.optional(
          v.picklist([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ]),
          'topology_graph',
        ),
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
    v.object({
      id: v.string(),
      cnode: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_ancestors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_descendants: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      relation: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ['subClassOf', 'BFO:0000050'],
        ),
      ),
      include_meta: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
