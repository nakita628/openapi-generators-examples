import { type } from 'arktype'

export const CapabilitiesSchema = type({
  files: type({ undelete: 'boolean', delete_from_trash: 'boolean' }),
})

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer
