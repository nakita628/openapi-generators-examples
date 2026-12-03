import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOntolIdentifier = os
  .route({
    method: 'GET',
    path: '/ontol/identifier/',
    tags: ['ontol/identifier'],
    summary: 'Fetches a map from CURIEs/IDs to labels',
    successDescription: 'Success',
  })
  .input(
    v.object({
      label: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
    v.object({
      label: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
    v.object({
      subject_category: v.string(),
      object_category: v.string(),
      subject_taxon: v.string(),
      evidence: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
    v.object({
      node: v.string(),
      ontology: v.string(),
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

export const postOntolSubgraphOntologyNode = os
  .route({
    method: 'POST',
    path: '/ontol/subgraph/{ontology}/{node}',
    tags: ['ontol'],
    summary: 'Extract a subgraph from an ontology',
    successDescription: 'Success',
  })
  .input(
    v.object({
      node: v.string(),
      ontology: v.string(),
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
