import { os } from '@orpc/server'
import { ReadyResponseSchema } from '../components'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    tags: ['health'],
    summary: 'Readiness for load balancers and readiness probes.',
    description:
      '`/health` is liveness and stays 200 while the process answers, so a liveness probe never\nrestarts a draining process; this route reports acceptance instead. Readiness covers the process\nlifecycle only: Fluss cluster availability surfaces through request errors and metrics, not by\nunloading every gateway instance at once.',
    successDescription: 'The gateway accepts application traffic',
  })
  .output(ReadyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
