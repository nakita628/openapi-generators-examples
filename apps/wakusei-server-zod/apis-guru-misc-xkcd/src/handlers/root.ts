import { os } from '@orpc/server'
import * as z from 'zod'

export const getComicIdInfo0Json = os
  .route({
    method: 'GET',
    path: '/{comicId}/info.0.json',
    description: 'Fetch comics and metadata  by comic id.\n',
  })
  .input(
    z.object({
      comicId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
