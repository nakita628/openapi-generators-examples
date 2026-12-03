import * as z from 'zod'

export const ThreadPoolInfoSchema = z.strictObject({
  availableCompletionThreads: z.int32().exactOptional(),
  availableWorkerThreads: z.int32().exactOptional(),
  maxCompletionThreads: z.int32().exactOptional(),
  maxWorkerThreads: z.int32().exactOptional(),
  minCompletionThreads: z.int32().exactOptional(),
  minWorkerThreads: z.int32().exactOptional(),
  occupiedCompletionThreads: z.int32().exactOptional(),
  occupiedWorkerThreads: z.int32().exactOptional(),
})

export type ThreadPoolInfoSchema = z.infer<typeof ThreadPoolInfoSchema>
