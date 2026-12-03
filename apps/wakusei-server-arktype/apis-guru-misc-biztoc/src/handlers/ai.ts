import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAiNews = os
  .route({
    method: 'GET',
    path: '/ai/news',
    summary: 'Retrieves the latest news whose content contains the query string.',
  })
  .input(type({ 'query?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
