import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['Search'],
    summary: 'Search',
    description: 'Search',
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
