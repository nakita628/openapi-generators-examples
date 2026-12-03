import * as z from 'zod'

export const RefSchema = z.int()

export type RefSchema = z.infer<typeof RefSchema>

export const RefWithRefSchema = z.object({
  code: z.int().exactOptional(),
  text: z.string().exactOptional(),
  array: z.array(RefSchema).exactOptional(),
})

export type RefWithRefSchema = z.infer<typeof RefWithRefSchema>
