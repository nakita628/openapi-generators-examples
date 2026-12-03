import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  files: v.object({
    versioning: v.boolean(),
    version_labeling: v.boolean(),
    version_deletion: v.boolean(),
  }),
})

export type CapabilitiesSchema = v.InferOutput<typeof CapabilitiesSchema>
