import * as v from 'valibot'

export const ErrorSchema = v.object({ error: v.string() })

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ForecastSchema = v.object({ uv: v.number(), uv_time: v.string() })

export type ForecastSchema = v.InferOutput<typeof ForecastSchema>

export const ForecastResultSchema = v.pipe(
  v.array(ForecastSchema),
  v.check((input) => new Set(input).size === input.length),
)

export type ForecastResultSchema = v.InferOutput<typeof ForecastResultSchema>

export const ProtectionResultSchema = v.object({
  ozone: v.number(),
  ozone_time: v.string(),
  uv: v.number(),
  uv_max: v.number(),
  uv_max_time: v.string(),
  uv_time: v.string(),
})

export type ProtectionResultSchema = v.InferOutput<typeof ProtectionResultSchema>

export const UvIndexResultSchema = v.object({
  from_time: v.string(),
  from_uv: v.number(),
  to_time: v.string(),
  to_uv: v.number(),
})

export type UvIndexResultSchema = v.InferOutput<typeof UvIndexResultSchema>
