import * as v from 'valibot'

export const CapabilitiesSchema = v.object({ systemtags: v.object({ enabled: v.literal(true) }) })

export type CapabilitiesSchema = v.InferOutput<typeof CapabilitiesSchema>
