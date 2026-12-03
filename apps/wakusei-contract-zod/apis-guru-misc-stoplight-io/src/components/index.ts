import * as z from 'zod'

export const SharedUserSchema = z.object({
  '': z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type SharedUserSchema = z.infer<typeof SharedUserSchema>

export const StandarderrorSchema = z.any()

export type StandarderrorSchema = z.infer<typeof StandarderrorSchema>
