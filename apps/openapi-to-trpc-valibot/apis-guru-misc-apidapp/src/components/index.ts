import * as v from 'valibot'

export const EmptySchema = v.object({})

export type EmptySchema = v.InferOutput<typeof EmptySchema>
