import { os } from '@orpc/server'
import * as v from 'valibot'
import { SuccessStatusSchema } from '../components'

export const postConfig = os
  .route({
    method: 'POST',
    path: '/config',
    tags: ['operations'],
    summary: 'Toggle Slow Request Log',
    description:
      'Enable logging of requests that take over a defined threshold of time. Default is `-1` which disables slow request logging. Slow requests are logged to the primary log file, with the prefix SLOW REQUEST.',
    successDescription: 'Toggle Slow Request Log database succeeded.',
  })
  .input(
    v.pipe(
      v.object({ 'log-slow-requests-time-ms': v.pipe(v.number(), v.integer()) }),
      v.metadata({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
    ),
  )
  .output(SuccessStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
