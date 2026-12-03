import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['rating'],
      summary: 'List all company ESG Ratings',
      successDescription: 'An array of ESG Ratings',
    })
    .input(z.object({ q: z.string() }))
    .output(
      z.object({
        company_name: z.string().exactOptional(),
        environment_score: z.number().exactOptional(),
        governance_score: z.number().exactOptional(),
        last_processing_date: z.iso.date().exactOptional(),
        social_score: z.number().exactOptional(),
        total: z.number().exactOptional(),
      }),
    ),
}
