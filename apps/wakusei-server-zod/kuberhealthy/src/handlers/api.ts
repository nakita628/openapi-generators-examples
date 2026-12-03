import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSummarySchema } from '../components'

export const getApiEvents = os
  .route({
    method: 'GET',
    path: '/api/events',
    summary: 'List Kubernetes events for a check',
    successDescription: 'Event list',
  })
  .input(z.object({ namespace: z.string(), healthcheck: z.string() }))
  .output(z.array(EventSummarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogs = os
  .route({
    method: 'GET',
    path: '/api/logs',
    summary: 'Retrieve logs for a checker pod',
    successDescription: 'Pod logs',
  })
  .input(
    z.object({
      namespace: z.string(),
      healthcheck: z.string(),
      pod: z.string(),
      format: z.literal('text'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogsStream = os
  .route({
    method: 'GET',
    path: '/api/logs/stream',
    summary: 'Stream logs for a running checker pod',
    successDescription: 'Streaming pod logs',
  })
  .input(z.object({ namespace: z.string(), healthcheck: z.string(), pod: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRun = os
  .route({
    method: 'POST',
    path: '/api/run',
    summary: 'Trigger an immediate healthcheck run',
    successStatus: 202,
    successDescription: 'Run started',
  })
  .input(z.object({ namespace: z.string(), healthcheck: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
