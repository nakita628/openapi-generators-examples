import { os } from '@orpc/server'
import * as z from 'zod'

export const getHooks = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooks = os
  .route({ method: 'POST', path: '/hooks', tags: ['hooks'], successDescription: 'Hook subscribed' })
  .input(
    z.object({
      action: z.enum(['subscribe', 'unsubscribe']),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      target_url: z.string().exactOptional(),
      event_type: z.enum(['all', 'sms_mo', 'dlr', 'voice_status']).exactOptional(),
      request_method: z.enum(['POST', 'JSON', 'GET']).default('POST').exactOptional(),
    }),
  )
  .output(z.object({ id: z.int().exactOptional(), success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
