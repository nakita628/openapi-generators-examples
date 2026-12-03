import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventSummarySchema } from '../components'

export const getApiEvents = os
  .route({
    method: 'GET',
    path: '/api/events',
    summary: 'List Kubernetes events for a check',
    successDescription: 'Event list',
  })
  .input(type({ namespace: type('string'), healthcheck: type('string') }))
  .output(type(EventSummarySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogs = os
  .route({
    method: 'GET',
    path: '/api/logs',
    summary: 'Retrieve logs for a checker pod',
    successDescription: 'Pod logs',
  })
  .input(
    type({
      namespace: type('string'),
      healthcheck: type('string'),
      pod: type('string'),
      format: type("'text'"),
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
  .input(type({ namespace: type('string'), healthcheck: type('string'), pod: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRun = os
  .route({
    method: 'POST',
    path: '/api/run',
    summary: 'Trigger an immediate healthcheck run',
    successStatus: 202,
    successDescription: 'Run started',
  })
  .input(type({ namespace: type('string'), healthcheck: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
