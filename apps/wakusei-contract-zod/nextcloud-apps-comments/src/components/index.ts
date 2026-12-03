import * as z from 'zod'

export const CapabilitiesSchema = z.object({ files: z.object({ comments: z.boolean() }) })

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>
