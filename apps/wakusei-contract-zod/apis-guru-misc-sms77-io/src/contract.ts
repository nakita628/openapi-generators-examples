import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAnalytics: oc
    .route({ method: 'GET', path: '/analytics', tags: ['analytics'] })
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        label: z.string().exactOptional(),
        subaccounts: z.string().exactOptional(),
        group_by: z.enum(['date', 'label', 'subaccount', 'country']).exactOptional(),
      }),
    )
    .output(
      z.object({
        date: z.string().exactOptional(),
        direct: z.int().exactOptional(),
        economy: z.int().exactOptional(),
        hlr: z.int().exactOptional(),
        inbound: z.int().exactOptional(),
        mnp: z.int().exactOptional(),
        usage_eur: z.float32().exactOptional(),
        voice: z.int().exactOptional(),
      }),
    ),
  getBalance: oc.route({ method: 'GET', path: '/balance', tags: ['balance'] }),
  getContacts: oc
    .route({ method: 'GET', path: '/contacts', tags: ['contacts'], successDescription: 'OK (CSV)' })
    .input(
      z.object({
        action: z.literal('read'),
        json: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(z.string().meta({ examples: ['"1";"Tommy Tester";"0049179876543210"'] })),
  postContacts: oc
    .route({ method: 'POST', path: '/contacts', tags: ['contacts'] })
    .input(
      z.object({
        action: z.enum(['del', 'write']),
        json: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
        id: z.string().exactOptional(),
        nick: z.string().exactOptional(),
        empfaenger: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .output(z.string().meta({ examples: [152] })),
  getHooks: oc
    .route({ method: 'GET', path: '/hooks', tags: ['hooks'] })
    .input(z.object({ action: z.literal('read') }))
    .output(
      z.object({
        hooks: z
          .array(
            z.object({
              created: z.string().exactOptional(),
              event_type: z.string().exactOptional(),
              id: z.string().exactOptional(),
              request_method: z.string().exactOptional(),
              target_url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        action: z.enum(['subscribe', 'unsubscribe']),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        target_url: z.string().exactOptional(),
        event_type: z.enum(['all', 'sms_mo', 'dlr', 'voice_status']).exactOptional(),
        request_method: z.enum(['POST', 'JSON', 'GET']).default('POST').exactOptional(),
      }),
    )
    .output(z.object({ id: z.int().exactOptional(), success: z.boolean().exactOptional() })),
  postLookup: oc.route({ method: 'POST', path: '/lookup', tags: ['lookup'] }).input(
    z.object({
      type: z.string(),
      number: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      json: z.string().exactOptional(),
    }),
  ),
  postLookupCnam: oc.route({ method: 'POST', path: '/lookup/cnam', tags: ['lookup'] }).input(
    z.object({
      number: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  ),
  postLookupFormat: oc.route({ method: 'POST', path: '/lookup/format', tags: ['lookup'] }).input(
    z.object({
      number: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  ),
  postLookupHlr: oc.route({ method: 'POST', path: '/lookup/hlr', tags: ['lookup'] }).input(
    z.object({
      number: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  ),
  postLookupMnp: oc.route({ method: 'POST', path: '/lookup/mnp', tags: ['lookup'] }).input(
    z.object({
      number: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      json: z.string().exactOptional(),
    }),
  ),
  getPricing: oc
    .route({ method: 'GET', path: '/pricing', tags: ['pricing'] })
    .input(z.object({ country: z.string().exactOptional(), format: z.string().exactOptional() })),
  postSms: oc
    .route({ method: 'POST', path: '/sms', tags: ['sms'] })
    .input(
      z.object({
        text: z.string(),
        to: z.string(),
        from: z.string().exactOptional(),
        foreign_id: z
          .string()
          .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
          .exactOptional(),
        label: z
          .string()
          .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
          .exactOptional(),
        udh: z.string().exactOptional(),
        delay: z.string().exactOptional(),
        debug: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        no_reload: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        unicode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        flash: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        utf8: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        details: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        return_msg_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        json: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
        performance_tracking: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        balance: z.float32().exactOptional(),
        debug: z.string().exactOptional(),
        messages: z
          .array(
            z.object({
              encoding: z.string().exactOptional(),
              error: z.string().exactOptional(),
              error_text: z.string().exactOptional(),
              id: z.string().exactOptional(),
              messages: z.array(z.string()).exactOptional(),
              parts: z.int().exactOptional(),
              price: z.int().exactOptional(),
              recipient: z.string().exactOptional(),
              sender: z.string().exactOptional(),
              success: z.boolean().exactOptional(),
              text: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        sms_type: z.enum(['economy', 'direct']).exactOptional(),
        success: z.string().exactOptional(),
        total_price: z.float32().exactOptional(),
      }),
    ),
  getStatus: oc
    .route({ method: 'GET', path: '/status', tags: ['status'] })
    .input(z.object({ msg_id: z.string() })),
  postValidateForVoice: oc
    .route({ method: 'POST', path: '/validate_for_voice', tags: ['validate_for_voice'] })
    .input(z.object({ number: z.string(), callback: z.url().exactOptional() }))
    .output(
      z.object({
        code: z.string().exactOptional(),
        error: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postVoice: oc
    .route({ method: 'POST', path: '/voice', tags: ['voice'] })
    .input(
      z.object({
        to: z.string(),
        text: z.string().max(10000),
        xml: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(1), z.literal(0)]),
          )
          .exactOptional(),
        from: z.string().exactOptional(),
      }),
    ),
}
