import * as v from 'valibot'

export const DesFacetSchema = v.union([v.array(v.any()), v.string()])

export type DesFacetSchema = v.InferOutput<typeof DesFacetSchema>

export const GeoFacetSchema = v.nullable(v.union([v.array(v.any()), v.string()]))

export type GeoFacetSchema = v.InferOutput<typeof GeoFacetSchema>

export const OrgFacetSchema = v.nullable(v.array(v.any()))

export type OrgFacetSchema = v.InferOutput<typeof OrgFacetSchema>

export const PerFacetSchema = v.nullable(v.array(v.any()))

export type PerFacetSchema = v.InferOutput<typeof PerFacetSchema>

export const ArticleSchema = v.partial(
  v.object({
    abstract: v.string(),
    byline: v.string(),
    column: v.string(),
    des_facet: DesFacetSchema,
    geo_facet: GeoFacetSchema,
    media: v.union([v.array(v.any()), v.string()]),
    org_facet: OrgFacetSchema,
    per_facet: PerFacetSchema,
    published_date: v.string(),
    section: v.string(),
    source: v.string(),
    title: v.string(),
    url: v.string(),
  }),
)

export type ArticleSchema = v.InferOutput<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = v.partial(
  v.object({
    abstract: v.string(),
    byline: v.string(),
    column: v.string(),
    count_type: v.string(),
    des_facet: DesFacetSchema,
    geo_facet: GeoFacetSchema,
    media: v.array(
      v.partial(
        v.object({
          caption: v.string(),
          copyright: v.string(),
          'media-metadata': v.partial(
            v.object({
              format: v.string(),
              height: v.pipe(v.number(), v.integer()),
              url: v.string(),
              width: v.pipe(v.number(), v.integer()),
            }),
          ),
          subtype: v.string(),
          type: v.string(),
        }),
      ),
    ),
    org_facet: OrgFacetSchema,
    per_facet: PerFacetSchema,
    published_date: v.string(),
    section: v.string(),
    source: v.string(),
    title: v.string(),
    url: v.string(),
  }),
)

export type ArticleWithCountTypeSchema = v.InferOutput<typeof ArticleWithCountTypeSchema>
