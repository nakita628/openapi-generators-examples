import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({ undelete: Schema.Boolean, delete_from_trash: Schema.Boolean }),
})

export type CapabilitiesSchema = Schema.Schema.Type<typeof CapabilitiesSchema>
