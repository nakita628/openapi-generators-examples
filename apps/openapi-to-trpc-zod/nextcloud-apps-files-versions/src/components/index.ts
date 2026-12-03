import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  files: z.object({
    versioning: z.boolean(),
    version_labeling: z.boolean(),
    version_deletion: z.boolean(),
  }),
})

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>
