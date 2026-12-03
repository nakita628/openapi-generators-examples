import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      aspectId: v.optional(
        v.picklist([
          'complete',
          'corpreg',
          'bcgaz1',
          'bcgaz2',
          'oic',
          'psl',
          'ecb',
          'hscr',
          'arch_oic',
        ]),
        'complete',
      ),
      q: v.optional(v.string(), 'water'),
      s: v.optional(v.string(), '0'),
      e: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      nFrag: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '5',
        ),
        v.metadata({ default: 5 }),
      ),
      lFrag: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
