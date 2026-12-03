import { type } from 'arktype'

export const ThreadPoolInfoSchema = type({
  'availableCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'availableWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'occupiedCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'occupiedWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ThreadPoolInfoSchema = typeof ThreadPoolInfoSchema.infer
