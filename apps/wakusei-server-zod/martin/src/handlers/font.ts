import { os } from '@orpc/server'
import * as z from 'zod'

export const getFontFontstackStartEnd = os
  .route({
    method: 'GET',
    path: '/font/{fontstack}/{start}-{end}',
    tags: ['crate::srv'],
    successDescription: 'Glyph PBF range',
  })
  .input(
    z.object({
      fontstack: z.string(),
      start: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      end: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
