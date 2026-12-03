import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DatasetSchema,
  FacetSchema,
  InvestigationSchema,
  SolrResponseSchema,
  SubstanceCompositionSchema,
  SubstanceSchema,
  SubstanceStudySchema,
  SubstanceStudySummarySchema,
} from './components'

export const contract = {
  getEnmDbInvestigation: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/investigation',
      tags: ['Studies'],
      summary: 'Details of multiple studies',
      description: 'Multiple studies in tabular form',
      successDescription: 'OK. Entries found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        type: z.enum([
          'byinvestigation',
          'byassay',
          'bysubstance',
          'byprovider',
          'bycitation',
          'bystudytype',
          'bystructure_inchikey',
          'bystructure_smiles',
          'bystructure_name',
          'bysubstance_name',
          'bysubstance_type',
        ]),
        search: z.string(),
        inchikey: z.string().exactOptional(),
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(InvestigationSchema),
  getEnmDbQueryCompoundTermRepresentation: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/query/compound/{term}/{representation}',
      tags: ['Structures'],
      summary: 'Exact chemical structure search',
      description: 'Returns compounds found',
      successDescription: 'OK. Entries found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        term: z.enum(['search', 'url', 'inchikey']),
        representation: z.enum([
          'all',
          'smiles',
          'reach',
          'stdinchi',
          'stdinchikey',
          'names',
          'iupac_name',
          'synonym',
          'cas',
          'einecs',
        ]),
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        casesens: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(DatasetSchema),
  getEnmDbQuerySimilarity: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/query/similarity',
      tags: ['Structures'],
      summary: 'Exact similarity search',
      description: 'Returns similar compounds',
      successDescription: 'OK. Entries found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(DatasetSchema),
  getEnmDbQuerySmarts: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/query/smarts',
      tags: ['Structures'],
      summary: 'Substructure search',
      description: 'Returns compounds with the specified substructure',
      successDescription: 'OK. Entries found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(DatasetSchema),
  getEnmDbQueryStudy: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/query/study',
      tags: ['Studies', 'Facets'],
      summary: 'Search endpoint summary',
      description: 'Returns endpoint summary',
      successDescription: 'OK.',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
      }),
    )
    .output(FacetSchema),
  getEnmDbSubstance: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/substance',
      tags: ['Substances'],
      summary: 'List substances',
      description: 'Returns a list of substances, according to the search criteria',
      successDescription: 'OK. Substances found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        search: z.string().exactOptional(),
        type: z
          .enum([
            'substancetype',
            'name',
            'like',
            'regexp',
            'uuif',
            'CompTox',
            'DOI',
            'reliability',
            'purposeFlag',
            'studyResultType',
            'isRobustStudy',
            'citation',
            'citationowner',
            'topcategory',
            'endpointcategory',
            'params',
            'owner_name',
            'owner_uuid',
            'related',
            'reference',
            'facet',
          ])
          .exactOptional(),
        compound_uri: z.string().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        addDummySubstance: z.stringbool().exactOptional(),
        studysummary: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SubstanceSchema),
  getEnmDbSubstanceUuid: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/substance/{uuid}',
      tags: ['Substances'],
      summary: 'Get a substance',
      description: 'Returns substance representation',
      successDescription: 'OK. Substances found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        'property_uris[]': z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SubstanceSchema),
  getEnmDbSubstanceUuidComposition: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/substance/{uuid}/composition',
      tags: ['Structures', 'Substances'],
      summary: 'Substance composition',
      description: 'Returns substance composition',
      successDescription: 'OK. compositions found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        all: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SubstanceCompositionSchema),
  getEnmDbSubstanceUuidStructures: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/substance/{uuid}/structures',
      tags: ['Structures', 'Substances'],
      summary: 'Get substance composition as a dataset',
      description: 'Returns substance composition',
      successDescription: 'OK. compositions found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(DatasetSchema),
  getEnmDbSubstanceUuidStudy: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/substance/{uuid}/study',
      tags: ['Studies', 'Substances'],
      summary: 'get substance study',
      description: 'Returns substance study representation',
      successDescription: 'OK. Substances found',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        investigation_uuid: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SubstanceStudySchema),
  getEnmDbSubstanceUuidStudySummary: oc
    .route({
      method: 'GET',
      path: '/enm/{db}/substance/{uuid}/studySummary',
      tags: ['Studies', 'Substances'],
      summary: 'Get study summary for the substance',
      description: 'Study summary',
      successDescription: 'OK.',
    })
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        result: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SubstanceStudySummarySchema),
  getSelect: oc
    .route({
      method: 'GET',
      path: '/select',
      tags: ['Search'],
      summary: 'Apache Solr powered search',
      description:
        'GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.',
      successDescription: 'Query performed successfully',
    })
    .input(
      z.object({
        q: z.string().exactOptional(),
        fq: z.string().exactOptional(),
        fl: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        wt: z.enum(['json', 'xml', 'csv']).default('xml').exactOptional(),
      }),
    )
    .output(SolrResponseSchema),
  postSelect: oc
    .route({
      method: 'POST',
      path: '/select',
      tags: ['Search'],
      summary: 'Apache Solr powered search',
      description:
        'POST is more complex to use, but also allows for much for complex and lengthy queries.',
      successDescription: 'Query performed successfully',
    })
    .input(
      z.object({
        wt: z.enum(['json', 'xml']).default('xml').exactOptional(),
        facet: z.object({}).exactOptional(),
        params: z
          .object({ fl: z.array(z.string()).exactOptional(), rows: z.int().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(SolrResponseSchema),
}
