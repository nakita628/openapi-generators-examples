import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServiceDependencySchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Get state of the server and its dependencies.',
  })
  .output(
    v.object({
      name: v.string(),
      version: v.pipe(v.string(), v.description("The Connect server's version")),
      dependencies: v.optional(v.array(ServiceDependencySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
