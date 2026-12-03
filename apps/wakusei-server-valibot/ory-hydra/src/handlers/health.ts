import { os } from '@orpc/server'
import * as v from 'valibot'
import { HealthStatusSchema } from '../components'

export const getHealthAlive = os
  .route({
    method: 'GET',
    path: '/health/alive',
    tags: ['metadata'],
    summary: 'Check HTTP Server Status',
    description:
      'This endpoint returns a HTTP 200 status code when Ory Hydra is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
    successDescription: 'Ory Hydra is ready to accept connections.',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthReady = os
  .route({
    method: 'GET',
    path: '/health/ready',
    tags: ['metadata'],
    summary: 'Check HTTP Server and Database Status',
    description:
      'This endpoint returns a HTTP 200 status code when Ory Hydra is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Hydra, the health status will never\nrefer to the cluster state, only to a single instance.',
    successDescription: 'Ory Hydra is ready to accept requests.',
  })
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
