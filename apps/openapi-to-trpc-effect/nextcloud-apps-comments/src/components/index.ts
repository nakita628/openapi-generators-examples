import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({ comments: Schema.Boolean }),
})

export type CapabilitiesSchema = Schema.Schema.Type<typeof CapabilitiesSchema>
