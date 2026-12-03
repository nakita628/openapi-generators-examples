import { os } from '@orpc/server'
import { type } from 'arktype'

export const getContacts = os
  .route({ method: 'GET', path: '/contacts', tags: ['contacts'], successDescription: 'OK (CSV)' })
  .input(
    type({
      action: type("'read'"),
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({ method: 'POST', path: '/contacts', tags: ['contacts'] })
  .input(
    type({
      action: type("'del' | 'write'"),
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1'),
      'id?': type('string'),
      'nick?': type('string'),
      'empfaenger?': type('string'),
      'email?': type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
