import { os } from '@orpc/server'
import * as z from 'zod'

export const getPlatformDocs = os
  .route({
    method: 'GET',
    path: '/platform/docs',
    tags: ['private'],
    summary: 'Browse API documentation',
    description: 'Access api docs as served by Redoc',
    successDescription: 'Redoc API documentation file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformDocsSwaggerUi = os
  .route({
    method: 'GET',
    path: '/platform/docs/swagger-ui',
    tags: ['private'],
    summary: 'Browse interactive API documentation',
    description: 'Interactive API docs using swagger-ui',
    successDescription: 'Swagger-UI API documentation file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateAutocomplete = os
  .route({
    method: 'GET',
    path: '/platform/private/autocomplete',
    tags: ['private'],
    summary: 'Get `autocomplete` objects.',
    description: 'Search for the closest term to autocomplete in the search box.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ q: z.string(), size: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPrivateBesthitsearch = os
  .route({
    method: 'POST',
    path: '/platform/private/besthitsearch',
    tags: ['private'],
    summary: 'Find the best hit',
    description: 'Fire the search method for multiple strings\n',
    successDescription: 'Successful response',
  })
  .input(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPrivateDisease = os
  .route({
    method: 'POST',
    path: '/platform/private/disease',
    tags: ['private'],
    summary: 'Find information about a list of diseases',
    description: 'Get `disease` objects.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.string().meta({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateDiseaseDisease = os
  .route({
    method: 'GET',
    path: '/platform/private/disease/{disease}',
    tags: ['private'],
    summary: 'Find information about a disease',
    description: 'Get `disease` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ disease: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateDrugDRUGID = os
  .route({
    method: 'GET',
    path: '/platform/private/drug/{DRUG_ID}',
    tags: ['private'],
    summary: 'Get drug by ID',
    description: 'Get `drug` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ DRUG_ID: z.string(), drug_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateEcoECOID = os
  .route({
    method: 'GET',
    path: '/platform/private/eco/{ECO_ID}',
    tags: ['private'],
    summary: 'Get evidence code by ID',
    description: 'Get `ECO` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ ECO_ID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPrivateEnrichmentTargets = os
  .route({
    method: 'POST',
    path: '/platform/private/enrichment/targets',
    tags: ['private'],
    summary: 'Enrichment analysis',
    description: 'Returns an enrichment analysis for a list of targets passed in the body\n',
    successDescription: 'Successful response',
  })
  .input(
    z
      .string()
      .meta({
        examples: [
          '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateQuicksearch = os
  .route({
    method: 'GET',
    path: '/platform/private/quicksearch',
    tags: ['private'],
    summary: 'Search most relevant results',
    description: 'Get `search-result` objects. Enables search bar functionality.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ q: z.string(), size: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPrivateRelation = os
  .route({
    method: 'POST',
    path: '/platform/private/relation',
    tags: ['private'],
    summary: 'Find related entities',
    description: 'Get `relation` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.string().meta({ examples: ['{"subject":["gene1", "gene2"]}\n'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateRelationDiseaseDisease = os
  .route({
    method: 'GET',
    path: '/platform/private/relation/disease/{disease}',
    tags: ['private'],
    summary: 'Find related entities by disease',
    description: 'Get `relation` objects starting from diseases.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ disease: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateRelationTargetTarget = os
  .route({
    method: 'GET',
    path: '/platform/private/relation/target/{target}',
    tags: ['private'],
    summary: 'Find related entities by target',
    description: 'Get `relation` objects starting from diseases.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ target: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPrivateTarget = os
  .route({
    method: 'POST',
    path: '/platform/private/target',
    tags: ['private'],
    summary: 'Find information about a list of targets',
    description: 'Get `target` objects. Used for the target profile page.\n',
    successDescription: 'Successful response',
  })
  .input(z.string().meta({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateTargetExpression = os
  .route({
    method: 'GET',
    path: '/platform/private/target/expression',
    tags: ['private'],
    summary: 'Query expression levels',
    description: 'Get `gene-expression` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ gene: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPrivateTargetExpression = os
  .route({
    method: 'POST',
    path: '/platform/private/target/expression',
    tags: ['private'],
    summary: 'Batch query expression levels',
    description: 'Get `gene-expression` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.string().meta({ examples: ['{"gene":["gene1", "gene2"]}\n'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPrivateTargetTarget = os
  .route({
    method: 'GET',
    path: '/platform/private/target/{target}',
    tags: ['private'],
    summary: 'Find information about a target',
    description: 'Get `target` objects.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ target: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicAssociation = os
  .route({
    method: 'GET',
    path: '/platform/public/association',
    tags: ['public', 'retrieve'],
    summary: 'Get association by id',
    description:
      'Once we integrate all evidence connecting a target to a specific disease, we\n compute an association score by the means of an harmonic sum. This *association score* provides\n an indication of how strong the evidence behind each connection is and can be\n used to rank genes in order of likelihood as drug targets.\n The association ID is constructed by using the Ensembl ID of the gene and the\n EFO ID for the disease (e.g. ENSG00000073756-EFO_0003767).\n The method returns an association object, which contains the data and summary\n on each evidence type included in the calculation of the score, as well as the score itself.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicAssociationFilter = os
  .route({
    method: 'GET',
    path: '/platform/public/association/filter',
    tags: ['public', 'filter'],
    summary: 'Filter available associations',
    description:
      'More complex queries for associations scores and objects can be done using\nthis method, which allows to sort in different order, restrict to a specific class\nof diseases or targets, as well as filtering results by score and associated pathways.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      target: z.string().exactOptional(),
      disease: z.string().exactOptional(),
      therapeutic_area: z.string().exactOptional(),
      datasource: z.string().exactOptional(),
      datatype: z.string().exactOptional(),
      pathway: z.string().exactOptional(),
      target_class: z.string().exactOptional(),
      uniprotkw: z.string().exactOptional(),
      direct: z.stringbool().exactOptional(),
      datastructure: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      facets: z.stringbool().default(false).exactOptional(),
      scorevalue_min: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      scorevalue_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      scorevalue_types: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      format: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPublicAssociationFilter = os
  .route({
    method: 'POST',
    path: '/platform/public/association/filter',
    tags: ['public', 'filter'],
    summary: 'Batch query available associations',
    description:
      'Complex queries and filters for association objects can also be submitted using a JSON\nobject and the equivalent POST method.\n',
    successDescription: 'Successful response',
  })
  .input(z.string().meta({ examples: ['{"target":["target1", "target2"]}\n'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicEvidence = os
  .route({
    method: 'GET',
    path: '/platform/public/evidence',
    tags: ['public', 'retrieve'],
    summary: 'Get evidence by ID',
    description:
      'We call **evidence** a unit of data that support a connection between a target and a disease.\nThe Open Targets Platform integrates multiple types of evidence including genetic associations,\nsomatic mutations, RNA expression and target-disease associations mined from the literature.\nThis method allows you to retrieve a single evidence item or a list of pieces of evidence by using their\ntargetvalidation.org ID.\n\nEvidence IDs are unique within each data release (e.g. `8ed3d7568a8c6cac9c95cfb869bac762` for release 1.2).\nYou can obtain a list of evidence and their IDs from other API calls such as [/public/evidence/filter](#!/public/get_public_evidence_filter).\n\n**Please note** that a specific evidence ID may change between data releases. We can not guarantee that a specific evidence ID will refer to the same piece of evidence connecting a target and its diseases.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPublicEvidence = os
  .route({
    method: 'POST',
    path: '/platform/public/evidence',
    tags: ['public', 'retrieve'],
    summary: 'Get evidence for a list of IDs',
    description:
      'This is the POST version of [/public/evidence](#!/public/get_public_evidence).\nIt allows to query for a list of evidence strings encoded in a `json` object to be passed in the body.\n',
    successDescription: 'Successful response',
  })
  .input(z.string().meta({ examples: ['{"id":["id1", "id2"]}\n'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicEvidenceFilter = os
  .route({
    method: 'GET',
    path: '/platform/public/evidence/filter',
    tags: ['public', 'filter'],
    summary: 'Filter available evidence',
    description:
      'The filter method allows to retrieve the specific data that supports a connection between targets and diseases.\nFilters can be used to restrict the results by source and type of data,\nor limit results to targets which are part of a particular pathway.\nMinimum and maximum scores can be specified as well as the type of evidence linking target and disease.\n**Note** that multiple genes and diseases can be specified in the same request.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      target: z.string().exactOptional(),
      disease: z.string().exactOptional(),
      'data source': z.string().exactOptional(),
      datatype: z.string().exactOptional(),
      pathway: z.string().exactOptional(),
      uniprotkw: z.string().exactOptional(),
      datastructure: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      scorevalue_min: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      scorevalue_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      format: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformPublicEvidenceFilter = os
  .route({
    method: 'POST',
    path: '/platform/public/evidence/filter',
    tags: ['public', 'filter'],
    summary: 'Batch filter available evidence',
    description:
      'POST version of [/public/evidence/filter](#!/public/get_public_evidence_filter).\nFilters can be specified as part of a `json` object in the body, simplifying the submission of queries.\n',
    successDescription: 'Successful response',
  })
  .input(
    z
      .string()
      .meta({
        examples: [
          '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicSearch = os
  .route({
    method: 'GET',
    path: '/platform/public/search',
    tags: ['public', 'search'],
    summary: 'Search for a disease or a target',
    description:
      'This method allows you to look for gene or diseases of interest using a free text search,\nreplicating the functionality of the search box on our homepage. It should be used to identify\nthe best match for a disease or target of interest, rather than gathering a specific set of evidence.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      q: z.string(),
      size: z.string().exactOptional(),
      from: z.string().exactOptional(),
      filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicUtilsMetrics = os
  .route({
    method: 'GET',
    path: '/platform/public/utils/metrics',
    tags: ['public', 'utils'],
    summary: 'Get metrics about the current data release',
    description:
      'Returns the metrics about associations and evidences, divided by datasource, genes and so on.\n',
    successDescription: 'Successful response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicUtilsPing = os
  .route({
    method: 'GET',
    path: '/platform/public/utils/ping',
    tags: ['public', 'utils'],
    summary: 'Ping service',
    description: 'Check if the API is up\n',
    successDescription: 'Successful response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicUtilsStats = os
  .route({
    method: 'GET',
    path: '/platform/public/utils/stats',
    tags: ['public', 'utils'],
    summary: 'Get statistics about the current data release',
    description: 'Returns the number of associations and evidences, divided by datasource.\n',
    successDescription: 'Successful response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicUtilsTherapeuticareas = os
  .route({
    method: 'GET',
    path: '/platform/public/utils/therapeuticareas',
    tags: ['public', 'utils'],
    summary: 'Get the list of therapeutic areas about the current data release',
    description: 'Returns the list of therapeutic areas for the current data release\n',
    successDescription: 'Successful response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPublicUtilsVersion = os
  .route({
    method: 'GET',
    path: '/platform/public/utils/version',
    tags: ['public', 'utils'],
    summary: 'Get API version',
    description: 'Returns current API version.\n',
    successDescription: 'Successful response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformSwagger = os
  .route({
    method: 'GET',
    path: '/platform/swagger',
    tags: ['private'],
    summary: 'Get OpenAPI schema',
    description: 'Get swagger.yaml specs for the API',
    successDescription: 'Swagger.yaml file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
