import { os } from '@orpc/server'
import * as z from 'zod'

export const getEnvironmentVariables = os
  .route({
    method: 'GET',
    path: '/environment-variables',
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    successDescription: 'Retrieve the environment variables as added in the Nango dashboard',
  })
  .output(
    z.array(
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the environment variable',
            examples: ['MY_SECRET_KEY'],
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['SK_373892NSHFNCOWFO...'],
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
