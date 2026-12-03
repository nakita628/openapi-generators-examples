import { type } from 'arktype'

export const EmptySchema = type({})

export type EmptySchema = typeof EmptySchema.infer
