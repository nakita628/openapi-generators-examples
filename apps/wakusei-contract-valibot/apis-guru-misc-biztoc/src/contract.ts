import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAiNews: oc
    .route({
      method: 'GET',
      path: '/ai/news',
      summary: 'Retrieves the latest news whose content contains the query string.',
    })
    .input(v.object({ query: v.optional(v.string()) })),
}
