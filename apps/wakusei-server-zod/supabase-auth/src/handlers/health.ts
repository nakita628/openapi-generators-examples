import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      version: z
        .string()
        .meta({ examples: ['v2.40.1'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['GoTrue'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ examples: ['GoTrue is a user registration and authentication API'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
