import { os } from '@orpc/server'
import * as z from 'zod'

export const getCommunityContentGetSortMediaFilterPage = os
  .route({
    method: 'GET',
    path: '/CommunityContent/Get/{sort}/{mediaFilter}/{page}/',
    tags: ['CommunityContent'],
    description: 'Returns community content.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      mediaFilter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      sort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
