import { os } from '@orpc/server'
import * as z from 'zod'

export const getOntolIdentifier = os
  .route({
    method: 'GET',
    path: '/ontol/identifier/',
    tags: ['ontol/identifier'],
    summary: 'Fetches a map from CURIEs/IDs to labels',
    successDescription: 'Success',
  })
  .input(
    z.object({
      label: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOntolIdentifier = os
  .route({
    method: 'POST',
    path: '/ontol/identifier/',
    tags: ['ontol/identifier'],
    summary: 'Fetches a map from CURIEs/IDs to labels',
    description:
      "Takes 'label' list argument either as a querystring argument or as a key\nin the POST body when content-type is application/json.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      label: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon = os
  .route({
    method: 'GET',
    path: '/ontol/information_content/{subject_category}/{object_category}/{subject_taxon}',
    tags: ['ontol'],
    summary: 'Returns information content (IC) for a set of relevant ontology classes',
    description:
      '```\nIC = -log2( freq(t) / popSize )\n```\n\nHere the frequency and population is calculated for a particular dataset:\ne.g. all human disease-phenotype associations',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject_category: z.string(),
      object_category: z.string(),
      subject_taxon: z.string(),
      evidence: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntolLabeler = os
  .route({
    method: 'GET',
    path: '/ontol/labeler/',
    tags: ['ontol/labeler'],
    summary: 'Fetches a map from CURIEs/IDs to labels',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntolSubgraphOntologyNode = os
  .route({
    method: 'GET',
    path: '/ontol/subgraph/{ontology}/{node}',
    tags: ['ontol'],
    summary: 'Extract a subgraph from an ontology',
    successDescription: 'Success',
  })
  .input(
    z.object({
      node: z.string(),
      ontology: z.string(),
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

export const postOntolSubgraphOntologyNode = os
  .route({
    method: 'POST',
    path: '/ontol/subgraph/{ontology}/{node}',
    tags: ['ontol'],
    summary: 'Extract a subgraph from an ontology',
    successDescription: 'Success',
  })
  .input(
    z.object({
      node: z.string(),
      ontology: z.string(),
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
