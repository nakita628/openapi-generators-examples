import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEnvironmentVariables = os
  .route({
    method: 'GET',
    path: '/environment-variables',
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    successDescription: 'Retrieve the environment variables as added in the Nango dashboard',
  })
  .output(
    type(
      type({
        'name?': type('string').describe('The name of the environment variable'),
        'value?': type('string').describe('The value of the environment variable'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
