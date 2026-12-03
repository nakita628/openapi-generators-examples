import { os } from '@orpc/server'
import { type } from 'arktype'

export const getComicIdInfo0Json = os
  .route({
    method: 'GET',
    path: '/{comicId}/info.0.json',
    description: 'Fetch comics and metadata  by comic id.\n',
  })
  .input(
    type({
      comicId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
