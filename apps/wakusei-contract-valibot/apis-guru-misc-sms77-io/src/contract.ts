import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAnalytics: oc
    .route({ method: 'GET', path: '/analytics', tags: ['analytics'] })
    .input(
      v.object({
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        label: v.optional(v.string()),
        subaccounts: v.optional(v.string()),
        group_by: v.optional(v.picklist(['date', 'label', 'subaccount', 'country'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          date: v.string(),
          direct: v.pipe(v.number(), v.integer()),
          economy: v.pipe(v.number(), v.integer()),
          hlr: v.pipe(v.number(), v.integer()),
          inbound: v.pipe(v.number(), v.integer()),
          mnp: v.pipe(v.number(), v.integer()),
          usage_eur: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          voice: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  getBalance: oc.route({ method: 'GET', path: '/balance', tags: ['balance'] }),
  getContacts: oc
    .route({ method: 'GET', path: '/contacts', tags: ['contacts'], successDescription: 'OK (CSV)' })
    .input(
      v.object({
        action: v.literal('read'),
        json: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(v.string(), v.metadata({ examples: ['"1";"Tommy Tester";"0049179876543210"'] })),
    ),
  postContacts: oc
    .route({ method: 'POST', path: '/contacts', tags: ['contacts'] })
    .input(
      v.object({
        action: v.picklist(['del', 'write']),
        json: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        id: v.optional(v.string()),
        nick: v.optional(v.string()),
        empfaenger: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: [152] }))),
  getHooks: oc
    .route({ method: 'GET', path: '/hooks', tags: ['hooks'] })
    .input(v.object({ action: v.literal('read') }))
    .output(
      v.partial(
        v.object({
          hooks: v.array(
            v.partial(
              v.object({
                created: v.string(),
                event_type: v.string(),
                id: v.string(),
                request_method: v.string(),
                target_url: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  postHooks: oc
    .route({
      method: 'POST',
      path: '/hooks',
      tags: ['hooks'],
      successDescription: 'Hook subscribed',
    })
    .input(
      v.object({
        action: v.picklist(['subscribe', 'unsubscribe']),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        target_url: v.optional(v.string()),
        event_type: v.optional(v.picklist(['all', 'sms_mo', 'dlr', 'voice_status'])),
        request_method: v.optional(v.optional(v.picklist(['POST', 'JSON', 'GET']), 'POST')),
      }),
    )
    .output(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), success: v.boolean() }))),
  postLookup: oc.route({ method: 'POST', path: '/lookup', tags: ['lookup'] }).input(
    v.object({
      type: v.string(),
      number: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      json: v.optional(v.string()),
    }),
  ),
  postLookupCnam: oc.route({ method: 'POST', path: '/lookup/cnam', tags: ['lookup'] }).input(
    v.object({
      number: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  postLookupFormat: oc.route({ method: 'POST', path: '/lookup/format', tags: ['lookup'] }).input(
    v.object({
      number: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  postLookupHlr: oc.route({ method: 'POST', path: '/lookup/hlr', tags: ['lookup'] }).input(
    v.object({
      number: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  postLookupMnp: oc.route({ method: 'POST', path: '/lookup/mnp', tags: ['lookup'] }).input(
    v.object({
      number: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      json: v.optional(v.string()),
    }),
  ),
  getPricing: oc
    .route({ method: 'GET', path: '/pricing', tags: ['pricing'] })
    .input(v.object({ country: v.optional(v.string()), format: v.optional(v.string()) })),
  postSms: oc
    .route({ method: 'POST', path: '/sms', tags: ['sms'] })
    .input(
      v.object({
        text: v.string(),
        to: v.string(),
        from: v.optional(v.string()),
        foreign_id: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
        label: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
        udh: v.optional(v.string()),
        delay: v.optional(v.string()),
        debug: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        no_reload: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        unicode: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        flash: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        utf8: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        details: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        return_msg_id: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        json: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        performance_tracking: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [1, 0] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(0)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          balance: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          debug: v.string(),
          messages: v.array(
            v.partial(
              v.object({
                encoding: v.string(),
                error: v.string(),
                error_text: v.string(),
                id: v.string(),
                messages: v.array(v.string()),
                parts: v.pipe(v.number(), v.integer()),
                price: v.pipe(v.number(), v.integer()),
                recipient: v.string(),
                sender: v.string(),
                success: v.boolean(),
                text: v.string(),
              }),
            ),
          ),
          sms_type: v.picklist(['economy', 'direct']),
          success: v.string(),
          total_price: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        }),
      ),
    ),
  getStatus: oc
    .route({ method: 'GET', path: '/status', tags: ['status'] })
    .input(v.object({ msg_id: v.string() })),
  postValidateForVoice: oc
    .route({ method: 'POST', path: '/validate_for_voice', tags: ['validate_for_voice'] })
    .input(v.object({ number: v.string(), callback: v.optional(v.pipe(v.string(), v.url())) }))
    .output(v.partial(v.object({ code: v.string(), error: v.string(), success: v.boolean() }))),
  postVoice: oc.route({ method: 'POST', path: '/voice', tags: ['voice'] }).input(
    v.object({
      to: v.string(),
      text: v.pipe(v.string(), v.maxCodePoints(10000)),
      xml: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
      ),
      from: v.optional(v.string()),
    }),
  ),
}
