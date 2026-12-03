import { os } from '@orpc/server'
import * as z from 'zod'

export const getBackdrops = os
  .route({
    method: 'GET',
    path: '/backdrops',
    tags: ['tmdb'],
    summary: 'Get backdrops of trending items',
    description: 'Returns a list of backdrop image paths in a JSON array.',
    successDescription: 'Results',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
