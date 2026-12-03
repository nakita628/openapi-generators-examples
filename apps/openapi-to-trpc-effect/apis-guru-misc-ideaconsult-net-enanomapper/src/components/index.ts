import { Schema } from 'effect'

export const DatasetSchema = Schema.Struct({
  dataEntry: Schema.optionalKey(Schema.Struct({})),
  feature: Schema.optionalKey(Schema.Struct({})),
  model_uri: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.Struct({})),
})

export type DatasetSchema = Schema.Schema.Type<typeof DatasetSchema>

export const FacetSchema = Schema.Struct({ facet: Schema.optionalKey(Schema.Struct({})) })

export type FacetSchema = Schema.Schema.Type<typeof FacetSchema>

export const InvestigationSchema = Schema.Struct({
  _childDocuments_: Schema.optionalKey(Schema.Struct({})),
  assay: Schema.optionalKey(Schema.String),
  document_uuid: Schema.optionalKey(Schema.String),
  effectendpoint: Schema.optionalKey(Schema.String),
  endpoint: Schema.optionalKey(Schema.String),
  endpointcategory: Schema.optionalKey(Schema.String),
  err: Schema.optionalKey(Schema.Number),
  errQualifier: Schema.optionalKey(Schema.String),
  guidance: Schema.optionalKey(Schema.String),
  investigation: Schema.optionalKey(Schema.String),
  loQualifier: Schema.optionalKey(Schema.String),
  loValue: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  owner_name: Schema.optionalKey(Schema.String),
  publicname: Schema.optionalKey(Schema.String),
  reference: Schema.optionalKey(Schema.String),
  reference_owner: Schema.optionalKey(Schema.String),
  reference_year: Schema.optionalKey(Schema.String),
  resulttype: Schema.optionalKey(Schema.String),
  s_uuid: Schema.optionalKey(Schema.String),
  studyResultType: Schema.optionalKey(Schema.String),
  substanceType: Schema.optionalKey(Schema.String),
  textValue: Schema.optionalKey(Schema.String),
  topcategory: Schema.optionalKey(Schema.String),
  type_s: Schema.optionalKey(Schema.String),
  unit: Schema.optionalKey(Schema.String),
  upQualifier: Schema.optionalKey(Schema.String),
  upValue: Schema.optionalKey(Schema.Number),
  updated: Schema.optionalKey(Schema.String),
})

export type InvestigationSchema = Schema.Schema.Type<typeof InvestigationSchema>

export const SolrQuerySchema = Schema.Struct({
  facet: Schema.optionalKey(Schema.String),
  filter: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sort: Schema.optionalKey(Schema.Boolean),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SolrQuerySchema = Schema.Schema.Type<typeof SolrQuerySchema>

export const SolrResponseSchema = Schema.Struct({
  response: Schema.optionalKey(
    Schema.Struct({
      docs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      maxScore: Schema.optionalKey(Schema.Number),
      numFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  responseHeader: Schema.optionalKey(
    Schema.Struct({
      QTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      params: Schema.optionalKey(Schema.Struct({})),
      status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      zkConnected: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type SolrResponseSchema = Schema.Schema.Type<typeof SolrResponseSchema>

export const SubstanceSchema = Schema.Struct({ substance: Schema.optionalKey(Schema.Struct({})) })

export type SubstanceSchema = Schema.Schema.Type<typeof SubstanceSchema>

export const SubstanceCompositionSchema = Schema.Struct({
  composition: Schema.optionalKey(Schema.Struct({})),
  feature: Schema.optionalKey(Schema.Struct({})),
})

export type SubstanceCompositionSchema = Schema.Schema.Type<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = Schema.Struct({ study: Schema.optionalKey(Schema.Struct({})) })

export type SubstanceStudySchema = Schema.Schema.Type<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = Schema.Struct({
  facet: Schema.optionalKey(Schema.Struct({})),
})

export type SubstanceStudySummarySchema = Schema.Schema.Type<typeof SubstanceStudySummarySchema>
