import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLinksNOffset = os
  .route({
    method: 'GET',
    path: '/links/{n}/{offset}',
    tags: ['Dynamic data'],
    summary: 'Generate a page containing n links to other pages which do the same.',
    successDescription: 'HTML links.',
  })
  .input(
    v.object({
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
