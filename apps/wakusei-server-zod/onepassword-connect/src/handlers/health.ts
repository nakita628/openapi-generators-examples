import { os } from '@orpc/server'
import * as z from 'zod'
import { ServiceDependencySchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Get state of the server and its dependencies.',
  })
  .output(
    z.object({
      name: z.string(),
      version: z.string().meta({ description: "The Connect server's version" }),
      dependencies: z.array(ServiceDependencySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
