import * as v from 'valibot'

export const ValidationResultSchema = v.object({ openapi: v.string() })

export type ValidationResultSchema = v.InferOutput<typeof ValidationResultSchema>
