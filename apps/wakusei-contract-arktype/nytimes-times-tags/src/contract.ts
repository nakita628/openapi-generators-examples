import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getTimestags: oc
    .route({ method: 'GET', path: '/timestags', successDescription: 'An array of tags' })
    .input(
      type({
        query: type('string'),
        'filter?': type("'Des' | 'Geo' | 'Org' | 'Per'"),
        'max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string[][]')),
}
