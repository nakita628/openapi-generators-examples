import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSms = os
  .route({ method: 'POST', path: '/sms', tags: ['sms'] })
  .input(
    type({
      text: type('string'),
      to: type('string'),
      'from?': type('string'),
      'foreign_id?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
      'label?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
      'udh?': type('string'),
      'delay?': type('string'),
      'debug?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'no_reload?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'unicode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'flash?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'utf8?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'details?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'return_msg_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'performance_tracking?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
    }),
  )
  .output(
    type({
      'balance?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'debug?': 'string',
      'messages?': type(
        type({
          'encoding?': 'string',
          'error?': 'string',
          'error_text?': 'string',
          'id?': 'string',
          'messages?': 'string[]',
          'parts?': 'number.integer',
          'price?': 'number.integer',
          'recipient?': 'string',
          'sender?': 'string',
          'success?': 'boolean',
          'text?': 'string',
        }),
      ).array(),
      'sms_type?': "'economy' | 'direct'",
      'success?': 'string',
      'total_price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
