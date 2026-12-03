import { os } from '@orpc/server'
import { ReadyCheckSchemaSchema } from '../components'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    tags: ['Operational'],
    summary: 'Get instance readiness status',
    description:
      'This operation returns information about whether this Unleash instance is ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
    successDescription: 'readyCheckSchema',
  })
  .output(ReadyCheckSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
