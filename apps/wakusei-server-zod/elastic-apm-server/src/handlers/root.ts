import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['server info'],
    summary: 'Get general server information',
    description:
      'This lightweight endpoint is useful as a server up/down health check.\nTo configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
    successDescription: 'A successful response indicates that the server is up.',
  })
  .output(
    z
      .object({
        build_date: z.string().exactOptional(),
        build_sha: z.string().exactOptional(),
        publish_ready: z.boolean().exactOptional(),
        version: z.string().exactOptional(),
      })
      .meta({
        description:
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['server info'],
    summary: 'Get general server information',
    successDescription: 'A successful response indicates that the server is up.',
  })
  .output(
    z
      .object({
        build_date: z.string().exactOptional(),
        build_sha: z.string().exactOptional(),
        publish_ready: z.boolean().exactOptional(),
        version: z.string().exactOptional(),
      })
      .meta({
        description:
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
