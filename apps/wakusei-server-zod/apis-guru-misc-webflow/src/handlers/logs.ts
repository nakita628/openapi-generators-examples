import { os } from '@orpc/server'
import * as z from 'zod'
import { LogSchema, LogsSchema } from '../components'

export const getLogs = os
  .route({ method: 'GET', path: '/logs', successDescription: '200 response' })
  .input(
    z.object({
      workflowId: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      order: z.string().exactOptional(),
      transitionExecutionId: z.string().exactOptional(),
      transitionId: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
      workflowExecutionId: z.string().exactOptional(),
    }),
  )
  .output(LogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogId = os
  .route({ method: 'GET', path: '/logs/{logId}', successDescription: '200 response' })
  .input(z.object({ logId: z.string() }))
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
