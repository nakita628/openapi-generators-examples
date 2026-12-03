import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHooks = os
  .route({ method: 'GET', path: '/hooks', tags: ['hooks'] })
  .input(type({ action: type("'read'") }))
  .output(
    type({
      'hooks?': type(
        type({
          'created?': 'string',
          'event_type?': 'string',
          'id?': 'string',
          'request_method?': 'string',
          'target_url?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooks = os
  .route({ method: 'POST', path: '/hooks', tags: ['hooks'], successDescription: 'Hook subscribed' })
  .input(
    type({
      action: type("'subscribe' | 'unsubscribe'"),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'target_url?': type('string'),
      'event_type?': type("'all' | 'sms_mo' | 'dlr' | 'voice_status'"),
      'request_method?': type("'POST' | 'JSON' | 'GET'"),
    }),
  )
  .output(type({ 'id?': 'number.integer', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
