import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEnvironmentVariables = os
  .route({
    method: 'GET',
    path: '/environment-variables',
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    successDescription: 'Retrieve the environment variables as added in the Nango dashboard',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the environment variable'),
            v.metadata({ examples: ['MY_SECRET_KEY'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable'),
            v.metadata({ examples: ['SK_373892NSHFNCOWFO...'] }),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
