import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        type: type(
          "'byinvestigation' | 'byassay' | 'bysubstance' | 'byprovider' | 'bycitation' | 'bystudytype' | 'bystructure_inchikey' | 'bystructure_smiles' | 'bystructure_name' | 'bysubstance_name' | 'bysubstance_type'",
        ),
        search: type('string'),
        'inchikey?': type('string'),
        'id?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        term: type("'search' | 'url' | 'inchikey'"),
        representation: type(
          "'all' | 'smiles' | 'reach' | 'stdinchi' | 'stdinchikey' | 'names' | 'iupac_name' | 'synonym' | 'cas' | 'einecs'",
        ),
        'search?': type('string'),
        'b64search?': type('string'),
        'casesens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': type('string'),
        'sameas?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        'search?': type('string'),
        'b64search?': type('string'),
        'type?': type("'smiles' | 'mol' | 'url'"),
        'threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dataset_uri?': type('string'),
        'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': type('string'),
        'sameas?': type('string'),
        'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        'search?': type('string'),
        'b64search?': type('string'),
        'type?': type("'smiles' | 'mol' | 'url'"),
        'dataset_uri?': type('string'),
        'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': type('string'),
        'sameas?': type('string'),
        'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        'top?': type("'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'"),
        'category?': type('string'),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        'search?': type('string'),
        'type?': type.enumerated(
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
        ),
        'compound_uri?': type('string'),
        'bundle_uri?': type('string'),
        'addDummySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'studysummary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        uuid: type('string'),
        'property_uris[]?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        uuid: type('string'),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        uuid: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        uuid: type('string'),
        'top?': type("'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'"),
        'category?': type('string'),
        'property_uri?': type('string'),
        'property?': type('string'),
        'investigation_uuid?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: type(
          "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        ),
        uuid: type('string'),
        'top?': type("'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'"),
        'category?': type('string'),
        'property_uri?': type('string'),
        'property?': type('string'),
        'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'q?': type('string'),
        'fq?': type('string'),
        'fl?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wt?': type("'json' | 'xml' | 'csv'"),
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
      type({
        'wt?': type("'json' | 'xml'"),
        'facet?': type({}),
        'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
      }),
    )
    .output(SolrResponseSchema),
}
