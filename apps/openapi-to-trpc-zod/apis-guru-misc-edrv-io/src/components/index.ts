import * as z from 'zod'

export const Schema1Schema = z.object({
  location: z.string().exactOptional(),
  manufacturer: z.string().exactOptional(),
  model: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  public: z.boolean().exactOptional(),
})

export type Schema1Schema = z.infer<typeof Schema1Schema>
