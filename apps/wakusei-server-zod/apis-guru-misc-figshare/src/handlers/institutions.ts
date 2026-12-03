import { os } from '@orpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

export const getInstitutionsInstitutionStringIdArticlesFilterBy = os
  .route({
    method: 'GET',
    path: '/institutions/{institution_string_id}/articles/filter-by',
    tags: ['institutions'],
    summary: 'Public Licenses',
    description: 'Returns a list of articles belonging to the institution',
    successDescription: 'OK. An array of articles',
  })
  .input(
    z.object({ institution_string_id: z.string(), resource_id: z.string(), filename: z.string() }),
  )
  .output(z.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
