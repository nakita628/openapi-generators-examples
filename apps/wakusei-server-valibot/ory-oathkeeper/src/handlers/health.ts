import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealthAlive = os
  .route({
    method: 'GET',
    path: '/health/alive',
    tags: ['metadata'],
    summary: 'Check HTTP Server Status',
    description:
      'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
    successDescription: 'Ory Oathkeeper is ready to accept connections.',
  })
  .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthReady = os
  .route({
    method: 'GET',
    path: '/health/ready',
    tags: ['metadata'],
    summary: 'Check HTTP Server and Database Status',
    description:
      'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Oathkeeper, the health status will never\nrefer to the cluster state, only to a single instance.',
    successDescription: 'Ory Oathkeeper is ready to accept requests.',
  })
  .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
