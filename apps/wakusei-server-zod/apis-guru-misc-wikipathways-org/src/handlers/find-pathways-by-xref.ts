import { os } from '@orpc/server'
import * as z from 'zod'

export const getFindPathwaysByXref = os
  .route({
    method: 'GET',
    path: '/findPathwaysByXref',
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByXref',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        ),
      ),
      codes: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        )
        .exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
