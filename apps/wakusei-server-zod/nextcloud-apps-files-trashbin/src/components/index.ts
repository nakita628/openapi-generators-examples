import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  files: z.object({ undelete: z.boolean(), delete_from_trash: z.boolean() }),
})

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>
