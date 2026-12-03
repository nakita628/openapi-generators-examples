import { os } from '@orpc/server'
import * as v from 'valibot'
import { LogSchema, LogsSchema } from '../components'

export const getLogs = os
  .route({ method: 'GET', path: '/logs', successDescription: '200 response' })
  .input(
    v.object({
      workflowId: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      order: v.optional(v.string()),
      transitionExecutionId: v.optional(v.string()),
      transitionId: v.optional(v.string()),
      maxResults: v.optional(v.string()),
      workflowExecutionId: v.optional(v.string()),
    }),
  )
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogId = os
  .route({ method: 'GET', path: '/logs/{logId}', successDescription: '200 response' })
  .input(v.object({ logId: v.string() }))
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
