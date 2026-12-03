import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        type: v.picklist([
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
        search: v.string(),
        inchikey: v.optional(v.string()),
        id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        term: v.picklist(['search', 'url', 'inchikey']),
        representation: v.picklist([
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
        search: v.optional(v.string()),
        b64search: v.optional(v.string()),
        casesens: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        bundle_uri: v.optional(v.string()),
        sameas: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        search: v.optional(v.string()),
        b64search: v.optional(v.string()),
        type: v.optional(v.picklist(['smiles', 'mol', 'url'])),
        threshold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        dataset_uri: v.optional(v.string()),
        filterBySubstance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        bundle_uri: v.optional(v.string()),
        sameas: v.optional(v.string()),
        mol: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        search: v.optional(v.string()),
        b64search: v.optional(v.string()),
        type: v.optional(v.picklist(['smiles', 'mol', 'url'])),
        dataset_uri: v.optional(v.string()),
        filterBySubstance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        bundle_uri: v.optional(v.string()),
        sameas: v.optional(v.string()),
        mol: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        top: v.optional(v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
        category: v.optional(v.string()),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        search: v.optional(v.string()),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
        compound_uri: v.optional(v.string()),
        bundle_uri: v.optional(v.string()),
        addDummySubstance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        studysummary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        'property_uris[]': v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        top: v.optional(v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
        category: v.optional(v.string()),
        property_uri: v.optional(v.string()),
        property: v.optional(v.string()),
        investigation_uuid: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        top: v.optional(v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
        category: v.optional(v.string()),
        property_uri: v.optional(v.string()),
        property: v.optional(v.string()),
        result: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        q: v.optional(v.string()),
        fq: v.optional(v.string()),
        fl: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        wt: v.optional(v.optional(v.picklist(['json', 'xml', 'csv']), 'xml')),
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
      v.object({
        wt: v.optional(v.optional(v.picklist(['json', 'xml']), 'xml')),
        facet: v.optional(v.object({})),
        params: v.optional(
          v.partial(v.object({ fl: v.array(v.string()), rows: v.pipe(v.number(), v.integer()) })),
        ),
      }),
    )
    .output(SolrResponseSchema),
}
