import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetColoredPathway = os
  .route({
    method: 'GET',
    path: '/getColoredPathway',
    tags: ['All functions', 'Download'],
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      revision: z.string(),
      graphId: z.preprocess(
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
      color: z.preprocess(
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
      fileType: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
