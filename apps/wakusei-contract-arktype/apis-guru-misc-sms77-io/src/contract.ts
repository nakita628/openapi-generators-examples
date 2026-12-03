import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAnalytics: oc
    .route({ method: 'GET', path: '/analytics', tags: ['analytics'] })
    .input(
      type({
        'start?': type('string'),
        'end?': type('string'),
        'label?': type('string'),
        'subaccounts?': type('string'),
        'group_by?': type("'date' | 'label' | 'subaccount' | 'country'"),
      }),
    )
    .output(
      type({
        'date?': 'string',
        'direct?': 'number.integer',
        'economy?': 'number.integer',
        'hlr?': 'number.integer',
        'inbound?': 'number.integer',
        'mnp?': 'number.integer',
        'usage_eur?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'voice?': 'number.integer',
      }),
    ),
  getBalance: oc.route({ method: 'GET', path: '/balance', tags: ['balance'] }),
  getContacts: oc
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
    .output(type('string')),
  postContacts: oc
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
    .output(type('string')),
  getHooks: oc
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
    ),
  postHooks: oc
    .route({
      method: 'POST',
      path: '/hooks',
      tags: ['hooks'],
      successDescription: 'Hook subscribed',
    })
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
    .output(type({ 'id?': 'number.integer', 'success?': 'boolean' })),
  postLookup: oc.route({ method: 'POST', path: '/lookup', tags: ['lookup'] }).input(
    type({
      type: type('string'),
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'json?': type('string'),
    }),
  ),
  postLookupCnam: oc.route({ method: 'POST', path: '/lookup/cnam', tags: ['lookup'] }).input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  ),
  postLookupFormat: oc.route({ method: 'POST', path: '/lookup/format', tags: ['lookup'] }).input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  ),
  postLookupHlr: oc.route({ method: 'POST', path: '/lookup/hlr', tags: ['lookup'] }).input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  ),
  postLookupMnp: oc.route({ method: 'POST', path: '/lookup/mnp', tags: ['lookup'] }).input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'json?': type('string'),
    }),
  ),
  getPricing: oc
    .route({ method: 'GET', path: '/pricing', tags: ['pricing'] })
    .input(type({ 'country?': type('string'), 'format?': type('string') })),
  postSms: oc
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
        'total_price?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    ),
  getStatus: oc
    .route({ method: 'GET', path: '/status', tags: ['status'] })
    .input(type({ msg_id: type('string') })),
  postValidateForVoice: oc
    .route({ method: 'POST', path: '/validate_for_voice', tags: ['validate_for_voice'] })
    .input(type({ number: type('string'), 'callback?': type('string.url') }))
    .output(type({ 'code?': 'string', 'error?': 'string', 'success?': 'boolean' })),
  postVoice: oc.route({ method: 'POST', path: '/voice', tags: ['voice'] }).input(
    type({
      to: type('string'),
      text: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      'xml?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'from?': type('string'),
    }),
  ),
}
