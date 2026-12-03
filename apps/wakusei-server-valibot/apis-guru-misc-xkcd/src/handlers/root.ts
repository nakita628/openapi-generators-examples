import { os } from '@orpc/server'
import * as v from 'valibot'

export const getComicIdInfo0Json = os
  .route({
    method: 'GET',
    path: '/{comicId}/info.0.json',
    description: 'Fetch comics and metadata  by comic id.\n',
  })
  .input(
    v.object({
      comicId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
