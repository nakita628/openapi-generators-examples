import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getHomeHighlights = os
  .route({
    method: 'GET',
    path: '/home/highlights',
    tags: ['Programmes (TLEOs)'],
    summary: 'Get programme highlights',
    description: 'Get programme highlights',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
