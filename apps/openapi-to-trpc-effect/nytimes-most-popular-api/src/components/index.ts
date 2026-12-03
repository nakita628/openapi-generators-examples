import { Schema } from 'effect'

export const DesFacetSchema = Schema.Union([Schema.Array(Schema.Unknown), Schema.String])

export type DesFacetSchema = Schema.Schema.Type<typeof DesFacetSchema>

export const GeoFacetSchema = Schema.NullOr(
  Schema.Union([Schema.Array(Schema.Unknown), Schema.String]),
)

export type GeoFacetSchema = Schema.Schema.Type<typeof GeoFacetSchema>

export const OrgFacetSchema = Schema.NullOr(Schema.Array(Schema.Unknown))

export type OrgFacetSchema = Schema.Schema.Type<typeof OrgFacetSchema>

export const PerFacetSchema = Schema.NullOr(Schema.Array(Schema.Unknown))

export type PerFacetSchema = Schema.Schema.Type<typeof PerFacetSchema>

export const ArticleSchema = Schema.Struct({
  abstract: Schema.optionalKey(Schema.String),
  byline: Schema.optionalKey(Schema.String),
  column: Schema.optionalKey(Schema.String),
  des_facet: Schema.optionalKey(DesFacetSchema),
  geo_facet: Schema.optionalKey(GeoFacetSchema),
  media: Schema.optionalKey(Schema.Union([Schema.Array(Schema.Unknown), Schema.String])),
  org_facet: Schema.optionalKey(OrgFacetSchema),
  per_facet: Schema.optionalKey(PerFacetSchema),
  published_date: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ArticleSchema = Schema.Schema.Type<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = Schema.Struct({
  abstract: Schema.optionalKey(Schema.String),
  byline: Schema.optionalKey(Schema.String),
  column: Schema.optionalKey(Schema.String),
  count_type: Schema.optionalKey(Schema.String),
  des_facet: Schema.optionalKey(DesFacetSchema),
  geo_facet: Schema.optionalKey(GeoFacetSchema),
  media: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        caption: Schema.optionalKey(Schema.String),
        copyright: Schema.optionalKey(Schema.String),
        'media-metadata': Schema.optionalKey(
          Schema.Struct({
            format: Schema.optionalKey(Schema.String),
            height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            url: Schema.optionalKey(Schema.String),
            width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        subtype: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  org_facet: Schema.optionalKey(OrgFacetSchema),
  per_facet: Schema.optionalKey(PerFacetSchema),
  published_date: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ArticleWithCountTypeSchema = Schema.Schema.Type<typeof ArticleWithCountTypeSchema>
