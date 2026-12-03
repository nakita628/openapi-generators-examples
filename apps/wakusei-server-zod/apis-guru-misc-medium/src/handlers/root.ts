import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Welcome'],
    summary: 'Get Welcome',
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
  })
  .output(
    z.object({
      developer: z
        .string()
        .meta({ description: "Full name of the API's developer", examples: ['Nishu Jain'] })
        .exactOptional(),
      documentation: z
        .string()
        .meta({
          description: "Link to the Medium API's documentation",
          examples: ['https://docs.mediumapi.com'],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'Email ID of the developer', examples: ['nishu@mediumapi.com'] })
        .exactOptional(),
      linkedin: z
        .string()
        .meta({
          description: 'LinkedIn Page URL',
          examples: ['https://www.linkedin.com/company/medium-api'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Full name of the API', examples: ['Medium API'] })
        .exactOptional(),
      twitter: z
        .string()
        .meta({ description: 'Twitter Profile URL', examples: ['https://twitter.com/medium_api'] })
        .exactOptional(),
      website: z
        .string()
        .meta({
          description: "Link to the Medium API's website",
          examples: ['https://mediumapi.com'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
