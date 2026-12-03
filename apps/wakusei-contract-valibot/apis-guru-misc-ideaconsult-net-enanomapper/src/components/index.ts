import * as v from 'valibot'

export const DatasetSchema = v.partial(
  v.object({
    dataEntry: v.object({}),
    feature: v.object({}),
    model_uri: v.string(),
    query: v.object({}),
  }),
)

export type DatasetSchema = v.InferOutput<typeof DatasetSchema>

export const FacetSchema = v.partial(v.object({ facet: v.object({}) }))

export type FacetSchema = v.InferOutput<typeof FacetSchema>

export const InvestigationSchema = v.partial(
  v.object({
    _childDocuments_: v.object({}),
    assay: v.string(),
    document_uuid: v.string(),
    effectendpoint: v.string(),
    endpoint: v.string(),
    endpointcategory: v.string(),
    err: v.number(),
    errQualifier: v.string(),
    guidance: v.string(),
    investigation: v.string(),
    loQualifier: v.string(),
    loValue: v.number(),
    name: v.string(),
    owner_name: v.string(),
    publicname: v.string(),
    reference: v.string(),
    reference_owner: v.string(),
    reference_year: v.string(),
    resulttype: v.string(),
    s_uuid: v.string(),
    studyResultType: v.string(),
    substanceType: v.string(),
    textValue: v.string(),
    topcategory: v.string(),
    type_s: v.string(),
    unit: v.string(),
    upQualifier: v.string(),
    upValue: v.number(),
    updated: v.string(),
  }),
)

export type InvestigationSchema = v.InferOutput<typeof InvestigationSchema>

export const SolrQuerySchema = v.partial(
  v.object({
    facet: v.string(),
    filter: v.string(),
    query: v.string(),
    rows: v.pipe(v.number(), v.integer()),
    sort: v.boolean(),
    start: v.pipe(v.number(), v.integer()),
  }),
)

export type SolrQuerySchema = v.InferOutput<typeof SolrQuerySchema>

export const SolrResponseSchema = v.partial(
  v.object({
    response: v.partial(
      v.object({
        docs: v.array(v.object({})),
        maxScore: v.number(),
        numFound: v.pipe(v.number(), v.integer()),
        start: v.pipe(v.number(), v.integer()),
      }),
    ),
    responseHeader: v.partial(
      v.object({
        QTime: v.pipe(v.number(), v.integer()),
        params: v.object({}),
        status: v.pipe(v.number(), v.integer()),
        zkConnected: v.boolean(),
      }),
    ),
  }),
)

export type SolrResponseSchema = v.InferOutput<typeof SolrResponseSchema>

export const SubstanceSchema = v.partial(v.object({ substance: v.object({}) }))

export type SubstanceSchema = v.InferOutput<typeof SubstanceSchema>

export const SubstanceCompositionSchema = v.partial(
  v.object({ composition: v.object({}), feature: v.object({}) }),
)

export type SubstanceCompositionSchema = v.InferOutput<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = v.partial(v.object({ study: v.object({}) }))

export type SubstanceStudySchema = v.InferOutput<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = v.partial(v.object({ facet: v.object({}) }))

export type SubstanceStudySummarySchema = v.InferOutput<typeof SubstanceStudySummarySchema>
