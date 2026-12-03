import { os } from '@orpc/server'
import { HealthCheckSchemaSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Operational'],
    summary: 'Get instance operational status',
    description:
      'This operation returns information about whether this Unleash instance is healthy and ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
    successDescription: 'healthCheckSchema',
  })
  .output(HealthCheckSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
