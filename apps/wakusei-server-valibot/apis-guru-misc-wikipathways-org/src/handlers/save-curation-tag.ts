import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSaveCurationTag = os
  .route({
    method: 'GET',
    path: '/saveCurationTag',
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
    description: 'saveCurationTag',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      tagName: v.string(),
      text: v.string(),
      revision: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth: v.string(),
      username: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
