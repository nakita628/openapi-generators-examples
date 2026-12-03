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
      'dependencies?': type(ServiceDependencySchema).array(),
      name: 'string',
      version: type('string').describe("The Connect server's version"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
