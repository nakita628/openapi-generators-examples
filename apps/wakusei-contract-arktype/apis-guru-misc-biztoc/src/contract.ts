import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAiNews: oc
    .route({
      method: 'GET',
      path: '/ai/news',
      summary: 'Retrieves the latest news whose content contains the query string.',
    })
    .input(type({ 'query?': type('string') })),
}
