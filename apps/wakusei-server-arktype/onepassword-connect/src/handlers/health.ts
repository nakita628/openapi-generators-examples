import { os } from '@orpc/server'
import { type } from 'arktype'
import { ServiceDependencySchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Get state of the server and its dependencies.',
  })
  .output(
    type({
      name: 'string',
      version: type('string').describe("The Connect server's version"),
      'dependencies?': type(ServiceDependencySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
