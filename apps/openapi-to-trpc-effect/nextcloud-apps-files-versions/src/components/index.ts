import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({
    versioning: Schema.Boolean,
    version_labeling: Schema.Boolean,
    version_deletion: Schema.Boolean,
  }),
})

export type CapabilitiesSchema = Schema.Schema.Type<typeof CapabilitiesSchema>
