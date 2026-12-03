import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAiNews = os
  .route({
    method: 'GET',
    path: '/ai/news',
    summary: 'Retrieves the latest news whose content contains the query string.',
  })
  .input(v.object({ query: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
