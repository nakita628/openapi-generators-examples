import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['system'],
    summary: 'Health probe for Kubernetes readiness/liveness',
    description:
      'Returns `200 OK` if the database is reachable and dynamic config has\nloaded, otherwise `503 Service Unavailable`. Used by the GKE ingress\nfor health checks. Response body is plain text for probe simplicity.\n',
    successDescription: 'Service is healthy',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
