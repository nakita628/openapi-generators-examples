import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetPathwayAs = os
  .route({
    method: 'GET',
    path: '/getPathwayAs',
    tags: ['Download', 'All functions'],
    description: 'getPathwayAsDownload a pathway in the specified file format.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      fileType: v.string(),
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
