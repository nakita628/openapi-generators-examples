import { os } from '@orpc/server'
import * as z from 'zod'

export const getProvidersJson = os
  .route({
    method: 'GET',
    path: '/providers.json',
    tags: ['APIs'],
    summary: 'List all providers',
    description: 'List all the providers in the directory\n',
  })
  .output(z.object({ data: z.array(z.string().min(1)).min(1).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
