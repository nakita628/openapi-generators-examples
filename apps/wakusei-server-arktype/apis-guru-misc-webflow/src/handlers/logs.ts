import { os } from '@orpc/server'
import { type } from 'arktype'
import { LogSchema, LogsSchema } from '../components'

export const getLogs = os
  .route({ method: 'GET', path: '/logs', successDescription: '200 response' })
  .input(
    type({
      'workflowId?': type('string'),
      'nextToken?': type('string'),
      'order?': type('string'),
      'transitionExecutionId?': type('string'),
      'transitionId?': type('string'),
      'maxResults?': type('string'),
      'workflowExecutionId?': type('string'),
    }),
  )
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogId = os
  .route({ method: 'GET', path: '/logs/{logId}', successDescription: '200 response' })
  .input(type({ logId: type('string') }))
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
