import { os } from '@orpc/server'
import {
  DebugReplayStartBodySchema,
  DebugReplayStartFromExportBodySchema,
  DebugReplayStartResponseSchema,
  DebugReplayStatusResponseSchema,
  DebugReplayStopResponseSchema,
} from '../components'

export const postDebugReplayStart = os
  .route({
    method: 'POST',
    path: '/debug_replay/start',
    tags: ['App'],
    summary: 'Start debug replay',
    description:
      "**Access:** Admin role required.\n\nStart a debug replay session from camera recordings. Returns immediately while clip generation runs as a background job; subscribe to the 'debug_replay' job_state WS topic to track progress.",
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(DebugReplayStartBodySchema)
  .output(DebugReplayStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDebugReplayStartFromExport = os
  .route({
    method: 'POST',
    path: '/debug_replay/start_from_export',
    tags: ['App'],
    summary: 'Start debug replay from an export',
    description:
      "**Access:** Admin role required.\n\nStart a debug replay session covering an existing export's time range. The end time is derived from the export's video duration.",
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(DebugReplayStartFromExportBodySchema)
  .output(DebugReplayStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugReplayStatus = os
  .route({
    method: 'GET',
    path: '/debug_replay/status',
    tags: ['App'],
    summary: 'Get debug replay status',
    description:
      '**Access:** Admin role required.\n\nGet the status of the current debug replay session.',
    successDescription: 'Successful Response',
  })
  .output(DebugReplayStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDebugReplayStop = os
  .route({
    method: 'POST',
    path: '/debug_replay/stop',
    tags: ['App'],
    summary: 'Stop debug replay',
    description:
      '**Access:** Admin role required.\n\nStop the active debug replay session and clean up all artifacts.',
    successDescription: 'Successful Response',
  })
  .output(DebugReplayStopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
