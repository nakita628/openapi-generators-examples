import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetPathway = os
  .route({
    method: 'GET',
    path: '/getPathway',
    tags: ['Pathway information', 'All functions'],
    description: 'getPathway',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      revision: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
