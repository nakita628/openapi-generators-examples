import * as z from 'zod'

export const CapabilitiesSchema = z.object({ systemtags: z.object({ enabled: z.literal(true) }) })

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>
