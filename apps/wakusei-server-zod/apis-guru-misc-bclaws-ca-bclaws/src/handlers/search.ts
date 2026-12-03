import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearchAspectIdFullsearch = os
  .route({
    method: 'GET',
    path: '/search/{aspectId}/fullsearch',
    tags: ['search'],
    summary:
      'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
    successDescription: 'List of metadata available for the specified aspect and search term',
  })
  .input(
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      q: z.string().default('water'),
      s: z.string().default('0'),
      e: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20),
      nFrag: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(5),
      lFrag: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
