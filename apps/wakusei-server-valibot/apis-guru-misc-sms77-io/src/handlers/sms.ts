import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSms = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
