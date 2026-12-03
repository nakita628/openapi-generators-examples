import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearch = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
