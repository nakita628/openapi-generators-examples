import { os } from '@orpc/server'
import * as v from 'valibot'
import { EventSummarySchema } from '../components'

export const getApiEvents = os
  .route({
    method: 'GET',
    path: '/api/events',
    summary: 'List Kubernetes events for a check',
    successDescription: 'Event list',
  })
  .input(v.object({ namespace: v.string(), healthcheck: v.string() }))
  .output(v.array(EventSummarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogs = os
  .route({
    method: 'GET',
    path: '/api/logs',
    summary: 'Retrieve logs for a checker pod',
    successDescription: 'Pod logs',
  })
  .input(
    v.object({
      namespace: v.string(),
      healthcheck: v.string(),
      pod: v.string(),
      format: v.literal('text'),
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
  .input(v.object({ namespace: v.string(), healthcheck: v.string(), pod: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRun = os
  .route({
    method: 'POST',
    path: '/api/run',
    summary: 'Trigger an immediate healthcheck run',
    successStatus: 202,
    successDescription: 'Run started',
  })
  .input(v.object({ namespace: v.string(), healthcheck: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
