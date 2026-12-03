import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetColoredPathway = os
  .route({
    method: 'GET',
    path: '/getColoredPathway',
    tags: ['All functions', 'Download'],
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      revision: v.string(),
      graphId: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      color: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      fileType: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
