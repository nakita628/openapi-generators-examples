import * as z from 'zod'

export const DatasetSchema = z.object({
  dataEntry: z.object({}).exactOptional(),
  feature: z.object({}).exactOptional(),
  model_uri: z.string().exactOptional(),
  query: z.object({}).exactOptional(),
})

export type DatasetSchema = z.infer<typeof DatasetSchema>

export const FacetSchema = z.object({ facet: z.object({}).exactOptional() })

export type FacetSchema = z.infer<typeof FacetSchema>

export const InvestigationSchema = z.object({
  _childDocuments_: z.object({}).exactOptional(),
  assay: z.string().exactOptional(),
  document_uuid: z.string().exactOptional(),
  effectendpoint: z.string().exactOptional(),
  endpoint: z.string().exactOptional(),
  endpointcategory: z.string().exactOptional(),
  err: z.number().exactOptional(),
  errQualifier: z.string().exactOptional(),
  guidance: z.string().exactOptional(),
  investigation: z.string().exactOptional(),
  loQualifier: z.string().exactOptional(),
  loValue: z.number().exactOptional(),
  name: z.string().exactOptional(),
  owner_name: z.string().exactOptional(),
  publicname: z.string().exactOptional(),
  reference: z.string().exactOptional(),
  reference_owner: z.string().exactOptional(),
  reference_year: z.string().exactOptional(),
  resulttype: z.string().exactOptional(),
  s_uuid: z.string().exactOptional(),
  studyResultType: z.string().exactOptional(),
  substanceType: z.string().exactOptional(),
  textValue: z.string().exactOptional(),
  topcategory: z.string().exactOptional(),
  type_s: z.string().exactOptional(),
  unit: z.string().exactOptional(),
  upQualifier: z.string().exactOptional(),
  upValue: z.number().exactOptional(),
  updated: z.string().exactOptional(),
})

export type InvestigationSchema = z.infer<typeof InvestigationSchema>

export const SolrQuerySchema = z.object({
  facet: z.string().exactOptional(),
  filter: z.string().exactOptional(),
  query: z.string().exactOptional(),
  rows: z.int().exactOptional(),
  sort: z.boolean().exactOptional(),
  start: z.int().exactOptional(),
})

export type SolrQuerySchema = z.infer<typeof SolrQuerySchema>

export const SolrResponseSchema = z.object({
  response: z
    .object({
      docs: z.array(z.object({})).exactOptional(),
      maxScore: z.number().exactOptional(),
      numFound: z.int().exactOptional(),
      start: z.int().exactOptional(),
    })
    .exactOptional(),
  responseHeader: z
    .object({
      QTime: z.int().exactOptional(),
      params: z.object({}).exactOptional(),
      status: z.int().exactOptional(),
      zkConnected: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type SolrResponseSchema = z.infer<typeof SolrResponseSchema>

export const SubstanceSchema = z.object({ substance: z.object({}).exactOptional() })

export type SubstanceSchema = z.infer<typeof SubstanceSchema>

export const SubstanceCompositionSchema = z.object({
  composition: z.object({}).exactOptional(),
  feature: z.object({}).exactOptional(),
})

export type SubstanceCompositionSchema = z.infer<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = z.object({ study: z.object({}).exactOptional() })

export type SubstanceStudySchema = z.infer<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = z.object({ facet: z.object({}).exactOptional() })

export type SubstanceStudySummarySchema = z.infer<typeof SubstanceStudySummarySchema>
