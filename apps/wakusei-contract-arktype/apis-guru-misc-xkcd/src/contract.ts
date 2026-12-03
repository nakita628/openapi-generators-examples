import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getInfo0Json: oc.route({
    method: 'GET',
    path: '/info.0.json',
    description: 'Fetch current comic and metadata.\n',
  }),
  getComicIdInfo0Json: oc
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
    ),
}
