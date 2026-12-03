import * as z from 'zod'

export const ErrorSchema = z.object({ error: z.string() })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const ForecastSchema = z.object({ uv: z.number(), uv_time: z.string() })

export type ForecastSchema = z.infer<typeof ForecastSchema>

export const ForecastResultSchema = z
  .array(ForecastSchema)
  .refine((val) => new Set(val).size === val.length)

export type ForecastResultSchema = z.infer<typeof ForecastResultSchema>

export const ProtectionResultSchema = z.object({
  ozone: z.number(),
  ozone_time: z.string(),
  uv: z.number(),
  uv_max: z.number(),
  uv_max_time: z.string(),
  uv_time: z.string(),
})

export type ProtectionResultSchema = z.infer<typeof ProtectionResultSchema>

export const UvIndexResultSchema = z.object({
  from_time: z.string(),
  from_uv: z.number(),
  to_time: z.string(),
  to_uv: z.number(),
})

export type UvIndexResultSchema = z.infer<typeof UvIndexResultSchema>
