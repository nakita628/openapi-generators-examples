import { os } from '@orpc/server'
import * as z from 'zod'

export const getAiNews = os
  .route({
    method: 'GET',
    path: '/ai/news',
    summary: 'Retrieves the latest news whose content contains the query string.',
  })
  .input(z.object({ query: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
