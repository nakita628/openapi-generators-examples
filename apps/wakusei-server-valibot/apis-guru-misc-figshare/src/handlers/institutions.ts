import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({ institution_string_id: v.string(), resource_id: v.string(), filename: v.string() }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
