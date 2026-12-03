import * as v from 'valibot'

export const CapabilitiesSchema = v.object({ files: v.object({ comments: v.boolean() }) })

export type CapabilitiesSchema = v.InferOutput<typeof CapabilitiesSchema>
