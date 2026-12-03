import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
