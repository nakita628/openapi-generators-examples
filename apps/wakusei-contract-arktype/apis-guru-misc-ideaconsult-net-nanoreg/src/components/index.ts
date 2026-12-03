import { type } from 'arktype'

export const DatasetSchema = type({
  'dataEntry?': type({}),
  'feature?': type({}),
  'model_uri?': 'string',
  'query?': type({}),
})

export type DatasetSchema = typeof DatasetSchema.infer

export const FacetSchema = type({ 'facet?': type({}) })

export type FacetSchema = typeof FacetSchema.infer

export const InvestigationSchema = type({
  '_childDocuments_?': type({}),
  'assay?': 'string',
  'document_uuid?': 'string',
  'effectendpoint?': 'string',
  'endpoint?': 'string',
  'endpointcategory?': 'string',
  'err?': 'number',
  'errQualifier?': 'string',
  'guidance?': 'string',
  'investigation?': 'string',
  'loQualifier?': 'string',
  'loValue?': 'number',
  'name?': 'string',
  'owner_name?': 'string',
  'publicname?': 'string',
  'reference?': 'string',
  'reference_owner?': 'string',
  'reference_year?': 'string',
  'resulttype?': 'string',
  's_uuid?': 'string',
  'studyResultType?': 'string',
  'substanceType?': 'string',
  'textValue?': 'string',
  'topcategory?': 'string',
  'type_s?': 'string',
  'unit?': 'string',
  'upQualifier?': 'string',
  'upValue?': 'number',
  'updated?': 'string',
})

export type InvestigationSchema = typeof InvestigationSchema.infer

export const SolrQuerySchema = type({
  'facet?': 'string',
  'filter?': 'string',
  'query?': 'string',
  'rows?': 'number.integer',
  'sort?': 'boolean',
  'start?': 'number.integer',
})

export type SolrQuerySchema = typeof SolrQuerySchema.infer

export const SolrResponseSchema = type({
  'response?': type({
    'docs?': type(type({})).array(),
    'maxScore?': 'number',
    'numFound?': 'number.integer',
    'start?': 'number.integer',
  }),
  'responseHeader?': type({
    'QTime?': 'number.integer',
    'params?': type({}),
    'status?': 'number.integer',
    'zkConnected?': 'boolean',
  }),
})

export type SolrResponseSchema = typeof SolrResponseSchema.infer

export const SubstanceSchema = type({ 'substance?': type({}) })

export type SubstanceSchema = typeof SubstanceSchema.infer

export const SubstanceCompositionSchema = type({ 'composition?': type({}), 'feature?': type({}) })

export type SubstanceCompositionSchema = typeof SubstanceCompositionSchema.infer

export const SubstanceStudySchema = type({ 'study?': type({}) })

export type SubstanceStudySchema = typeof SubstanceStudySchema.infer

export const SubstanceStudySummarySchema = type({ 'facet?': type({}) })

export type SubstanceStudySummarySchema = typeof SubstanceStudySummarySchema.infer
