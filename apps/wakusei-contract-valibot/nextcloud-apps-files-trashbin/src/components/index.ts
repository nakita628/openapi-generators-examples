import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  files: v.object({ undelete: v.boolean(), delete_from_trash: v.boolean() }),
})

export type CapabilitiesSchema = v.InferOutput<typeof CapabilitiesSchema>
