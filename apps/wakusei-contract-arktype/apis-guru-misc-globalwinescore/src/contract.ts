import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGlobalwinescores: oc
    .route({
      method: 'GET',
      path: '/globalwinescores/',
      tags: ['GlobalWineScore'],
      summary: 'List all historical GWS',
      description: 'Returns all available GWS',
    })
    .input(
      type({
        'wine_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'vintage?': type('string'),
        'color?': type("'red' | 'white' | 'pink'"),
        'is_primeurs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lwin?': type('string'),
        'lwin_11?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'ordering?': type("'date' | '-date' | 'score' | '-score'"),
      }),
    ),
  getGlobalwinescoresLatest: oc
    .route({
      method: 'GET',
      path: '/globalwinescores/latest/',
      tags: ['GlobalWineScore'],
      summary: 'List all latest GWS',
      description: 'Returns the latest GWS available per wine/vintage.',
    })
    .input(
      type({
        'wine_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'vintage?': type('string'),
        'color?': type("'red' | 'white' | 'pink'"),
        'is_primeurs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lwin?': type('string'),
        'lwin_11?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'ordering?': type("'date' | '-date' | 'score' | '-score'"),
      }),
    ),
}
