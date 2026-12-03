import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  systemtags: Schema.Struct({ enabled: Schema.Literal(true) }),
})

export type CapabilitiesSchema = Schema.Schema.Type<typeof CapabilitiesSchema>
