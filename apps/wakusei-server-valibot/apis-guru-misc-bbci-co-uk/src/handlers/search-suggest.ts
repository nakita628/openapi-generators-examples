import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getSearchSuggest = os
  .route({
    method: 'GET',
    path: '/search-suggest',
    tags: ['Search'],
    summary: 'Search-suggest',
    description: 'Search-suggest',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      q: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
