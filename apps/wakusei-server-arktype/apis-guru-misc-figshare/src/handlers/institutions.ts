import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      institution_string_id: type('string'),
      resource_id: type('string'),
      filename: type('string'),
    }),
  )
  .output(type(ArticleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
