import { os } from '@orpc/server'
import { ServerLogRequestSchema } from '../components'

export const postDebugLog = os
  .route({
    method: 'POST',
    path: '/debug/log/',
    tags: ['debug'],
    description:
      "Debug-only endpoint to allow frontend to log messages, usable\nwhen browser develooper-tools aren't available.\n\nNever available in production.",
    successStatus: 201,
    successDescription: 'No response body',
  })
  .input(ServerLogRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
