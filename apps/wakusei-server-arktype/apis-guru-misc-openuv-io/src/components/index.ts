import { type } from 'arktype'

export const ErrorSchema = type({ error: 'string' })

export type ErrorSchema = typeof ErrorSchema.infer

export const ForecastSchema = type({ uv: 'number', uv_time: 'string' })

export type ForecastSchema = typeof ForecastSchema.infer

export const ForecastResultSchema = type(ForecastSchema)
  .array()
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)

export type ForecastResultSchema = typeof ForecastResultSchema.infer

export const ProtectionResultSchema = type({
  ozone: 'number',
  ozone_time: 'string',
  uv: 'number',
  uv_max: 'number',
  uv_max_time: 'string',
  uv_time: 'string',
})

export type ProtectionResultSchema = typeof ProtectionResultSchema.infer

export const UvIndexResultSchema = type({
  from_time: 'string',
  from_uv: 'number',
  to_time: 'string',
  to_uv: 'number',
})

export type UvIndexResultSchema = typeof UvIndexResultSchema.infer
