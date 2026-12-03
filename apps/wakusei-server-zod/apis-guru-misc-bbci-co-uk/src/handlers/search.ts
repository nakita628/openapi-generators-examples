import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      q: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
