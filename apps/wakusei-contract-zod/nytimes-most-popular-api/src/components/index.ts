import * as z from 'zod'

export const DesFacetSchema = z.xor([z.array(z.any()), z.string()])

export type DesFacetSchema = z.infer<typeof DesFacetSchema>

export const GeoFacetSchema = z.xor([z.array(z.any()), z.string()]).nullable()

export type GeoFacetSchema = z.infer<typeof GeoFacetSchema>

export const OrgFacetSchema = z.array(z.any()).nullable()

export type OrgFacetSchema = z.infer<typeof OrgFacetSchema>

export const PerFacetSchema = z.array(z.any()).nullable()

export type PerFacetSchema = z.infer<typeof PerFacetSchema>

export const ArticleSchema = z.object({
  abstract: z.string().exactOptional(),
  byline: z.string().exactOptional(),
  column: z.string().exactOptional(),
  des_facet: DesFacetSchema.exactOptional(),
  geo_facet: GeoFacetSchema.exactOptional(),
  media: z.xor([z.array(z.any()), z.string()]).exactOptional(),
  org_facet: OrgFacetSchema.exactOptional(),
  per_facet: PerFacetSchema.exactOptional(),
  published_date: z.string().exactOptional(),
  section: z.string().exactOptional(),
  source: z.string().exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ArticleSchema = z.infer<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = z.object({
  abstract: z.string().exactOptional(),
  byline: z.string().exactOptional(),
  column: z.string().exactOptional(),
  count_type: z.string().exactOptional(),
  des_facet: DesFacetSchema.exactOptional(),
  geo_facet: GeoFacetSchema.exactOptional(),
  media: z
    .array(
      z.object({
        caption: z.string().exactOptional(),
        copyright: z.string().exactOptional(),
        'media-metadata': z
          .object({
            format: z.string().exactOptional(),
            height: z.int().exactOptional(),
            url: z.string().exactOptional(),
            width: z.int().exactOptional(),
          })
          .exactOptional(),
        subtype: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  org_facet: OrgFacetSchema.exactOptional(),
  per_facet: PerFacetSchema.exactOptional(),
  published_date: z.string().exactOptional(),
  section: z.string().exactOptional(),
  source: z.string().exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ArticleWithCountTypeSchema = z.infer<typeof ArticleWithCountTypeSchema>
