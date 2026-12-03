import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOntolIdentifier = os
  .route({
    method: 'GET',
    path: '/ontol/identifier/',
    tags: ['ontol/identifier'],
    summary: 'Fetches a map from CURIEs/IDs to labels',
    successDescription: 'Success',
  })
  .input(
    type({
      label: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      label: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      subject_category: type('string'),
      object_category: type('string'),
      subject_taxon: type('string'),
      'evidence?': type('string'),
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
    type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      node: type('string'),
      ontology: type('string'),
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

export const postOntolSubgraphOntologyNode = os
  .route({
    method: 'POST',
    path: '/ontol/subgraph/{ontology}/{node}',
    tags: ['ontol'],
    summary: 'Extract a subgraph from an ontology',
    successDescription: 'Success',
  })
  .input(
    type({
      node: type('string'),
      ontology: type('string'),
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
