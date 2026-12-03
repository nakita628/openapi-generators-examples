import * as z from 'zod'

export const EmptySchema = z.object({})

export type EmptySchema = z.infer<typeof EmptySchema>
