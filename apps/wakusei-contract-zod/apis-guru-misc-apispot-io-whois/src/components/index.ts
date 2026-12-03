import * as z from 'zod'

export const BatchSchema = z.object({
  completed: z.boolean().exactOptional(),
  count: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  id: z.string().exactOptional(),
  operation: z.string().exactOptional(),
  results: z.array(z.any()).exactOptional(),
  status: z.string().exactOptional(),
})

export type BatchSchema = z.infer<typeof BatchSchema>

export const ArrayOfBatchSchema = z.object({ batches: z.array(BatchSchema).exactOptional() })

export type ArrayOfBatchSchema = z.infer<typeof ArrayOfBatchSchema>
