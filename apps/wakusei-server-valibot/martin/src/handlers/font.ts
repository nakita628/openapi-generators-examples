import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFontFontstackStartEnd = os
  .route({
    method: 'GET',
    path: '/font/{fontstack}/{start}-{end}',
    tags: ['crate::srv'],
    successDescription: 'Glyph PBF range',
  })
  .input(
    v.object({
      fontstack: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      end: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
