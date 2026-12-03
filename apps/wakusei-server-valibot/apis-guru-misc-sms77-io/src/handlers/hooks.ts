import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHooks = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooks = os
  .route({ method: 'POST', path: '/hooks', tags: ['hooks'], successDescription: 'Hook subscribed' })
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
  .output(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
