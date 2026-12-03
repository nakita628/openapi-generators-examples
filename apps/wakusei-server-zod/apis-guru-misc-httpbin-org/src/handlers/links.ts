import { os } from '@orpc/server'
import * as z from 'zod'

export const getLinksNOffset = os
  .route({
    method: 'GET',
    path: '/links/{n}/{offset}',
    tags: ['Dynamic data'],
    summary: 'Generate a page containing n links to other pages which do the same.',
    successDescription: 'HTML links.',
  })
  .input(
    z.object({
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      offset: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
