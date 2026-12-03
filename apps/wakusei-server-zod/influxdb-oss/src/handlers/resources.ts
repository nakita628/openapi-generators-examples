import { os } from '@orpc/server'
import * as z from 'zod'

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources',
    tags: ['Resources', 'System information endpoints'],
    summary: 'List all known resources',
    successDescription: 'All resources targets',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
