import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['general'],
    summary: 'Service healthcheck.',
    description: 'Ping this endpoint to receive information about the health of the service.',
    successDescription: 'Service is healthy.\n',
  })
  .output(
    v.partial(
      v.object({
        version: v.pipe(v.string(), v.metadata({ examples: ['v2.40.1'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['GoTrue'] })),
        description: v.pipe(
          v.string(),
          v.metadata({ examples: ['GoTrue is a user registration and authentication API'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
