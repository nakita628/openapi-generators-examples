import { os } from '@orpc/server'
import * as z from 'zod'

export const postAuthorize = os
  .route({
    method: 'POST',
    path: '/authorize',
    summary: 'Get a JWT from login + password + API key',
    successDescription: 'Authentication succeeded',
  })
  .input(z.object({ login: z.string(), password: z.string(), apikey: z.string() }))
  .output(
    z.object({
      token: z.string(),
      teampass_version: z
        .string()
        .regex(/^\d+\.\d+\.\d+\.\d+$/)
        .meta({
          description:
            'Complete TeamPass server release version returned in the response body, outside the JWT.',
          examples: ['3.2.1.2'],
        }),
      teampass_version_major: z
        .string()
        .regex(/^\d+\.\d+\.\d+$/)
        .meta({
          description:
            'Base TeamPass server version (major.minor.patch) returned in the response body.',
          examples: ['3.2.1'],
        }),
      teampass_version_minor: z
        .string()
        .regex(/^\d+$/)
        .meta({
          description: 'Final TeamPass release revision component returned in the response body.',
          examples: ['2'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
