import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAiNews: oc
    .route({
      method: 'GET',
      path: '/ai/news',
      summary: 'Retrieves the latest news whose content contains the query string.',
    })
    .input(z.object({ query: z.string().exactOptional() })),
}
