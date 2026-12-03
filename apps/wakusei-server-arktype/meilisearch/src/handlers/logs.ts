import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetLogsSchema, UpdateStderrLogsSchema } from '../components'

export const postLogsStderr = os
  .route({
    method: 'POST',
    path: '/logs/stderr',
    tags: ['Logs'],
    summary: 'Update target of the console logs',
    description:
      'This route lets you specify at runtime the level of the console logs outputted on stderr.',
    successStatus: 204,
    successDescription: 'The console logs have been updated',
  })
  .input(UpdateStderrLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogsStream = os
  .route({
    method: 'POST',
    path: '/logs/stream',
    tags: ['Logs'],
    summary: 'Retrieve logs',
    description:
      "Stream logs over HTTP. The format of the logs depends on the configuration specified in the payload.\nThe logs are sent as multi-part, and the stream never stops, so make sure your clients correctly handle that.\nTo make the server stop sending you logs, you can call the `DELETE /logs/stream` route.\n\nThere can only be one listener at a timeand an error will be returned if you call this route while it's being used by another client.",
    successDescription: 'Logs are being returned',
  })
  .input(GetLogsSchema)
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogsStream = os
  .route({
    method: 'DELETE',
    path: '/logs/stream',
    tags: ['Logs'],
    summary: 'Stop retrieving logs',
    description:
      'Call this route to make the engine stops sending logs through the `POST /logs/stream` route.',
    successStatus: 204,
    successDescription: 'Logs are being returned',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
