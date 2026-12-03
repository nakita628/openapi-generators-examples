import * as z from 'zod'

export const ResponseItemSchema = z.object({
  data: z.object({}),
  message: z.string().meta({ examples: ['SUCCESS'] }),
  result: z.int().meta({ examples: [200] }),
})

export type ResponseItemSchema = z.infer<typeof ResponseItemSchema>
