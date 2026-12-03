import * as z from 'zod'

export const AreaSchema = z.object({
  Description: z.string(),
  Id: z.string().exactOptional(),
  Name: z.string(),
  XLatitude: z
    .string()
    .regex(
      /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
    ),
  XLongitude: z
    .string()
    .regex(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
  YLatitude: z
    .string()
    .regex(
      /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
    ),
  YLongitude: z
    .string()
    .regex(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
})

export type AreaSchema = z.infer<typeof AreaSchema>

export const AreaResponseSchema = z.object({
  areas: z.array(AreaSchema).exactOptional(),
  row_count: z.int32().exactOptional(),
})

export type AreaResponseSchema = z.infer<typeof AreaResponseSchema>

export const QualitiesSchema = z.object({
  Date: z.iso.datetime({ offset: true }).exactOptional(),
  Quality: z.int32().exactOptional(),
})

export type QualitiesSchema = z.infer<typeof QualitiesSchema>

export const DailyQualityResponseSchema = z.object({
  Qualities: z.array(QualitiesSchema).exactOptional(),
  row_count: z.int32().exactOptional(),
})

export type DailyQualityResponseSchema = z.infer<typeof DailyQualityResponseSchema>

export const ObjectSchema = z.object({})

export type ObjectSchema = z.infer<typeof ObjectSchema>

export const OverallQualityResponseSchema = z.object({
  data_quality: z.int32().exactOptional(),
  end_date: z.string().exactOptional(),
  row_count: z.int32().exactOptional(),
  sites: z.string().exactOptional(),
  start_date: z.string().exactOptional(),
})

export type OverallQualityResponseSchema = z.infer<typeof OverallQualityResponseSchema>

export const SiteResultSchema = z.object({
  Description: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  Latitude: z.number().exactOptional(),
  Longitude: z.number().exactOptional(),
  Name: z.string().exactOptional(),
  Status: z.string().exactOptional(),
})

export type SiteResultSchema = z.infer<typeof SiteResultSchema>

export const SiteResponseSchema = z.object({
  row_count: z.int32().exactOptional(),
  sites: z.array(SiteResultSchema).exactOptional(),
})

export type SiteResponseSchema = z.infer<typeof SiteResponseSchema>

export const SiteTypeSchema = z.object({
  Description: z.string().exactOptional(),
  Id: z.string().exactOptional(),
})

export type SiteTypeSchema = z.infer<typeof SiteTypeSchema>

export const SitesSchema = z.object({
  Active: z.array(z.boolean()).exactOptional(),
  Description: z.array(z.string()).exactOptional(),
  Id: z.array(z.string()).exactOptional(),
  Lattitude: z.array(z.number()).exactOptional(),
  Longitude: z.array(z.number()).exactOptional(),
  SiteId: z.array(z.string()).exactOptional(),
})

export type SitesSchema = z.infer<typeof SitesSchema>

export const SiteTypeLayerSchema = z.object({ Sites: z.array(SitesSchema).exactOptional() })

export type SiteTypeLayerSchema = z.infer<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = z.object({
  row_count: z.int32().exactOptional(),
  sitetypes: z.array(SiteTypeSchema).exactOptional(),
})

export type SiteTypeResponseSchema = z.infer<typeof SiteTypeResponseSchema>
