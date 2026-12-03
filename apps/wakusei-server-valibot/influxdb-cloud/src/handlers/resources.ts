import { os } from '@orpc/server'
import * as v from 'valibot'

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources',
    tags: ['Resources', 'System information endpoints'],
    summary: 'List all known resources',
    successDescription: 'All resources targets',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
