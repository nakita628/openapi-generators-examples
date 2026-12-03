import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      v.object({
        action: v.picklist(['subscribe', 'unsubscribe']),
        id: v.optional(v.pipe(v.number(), v.integer())),
        target_url: v.optional(v.string()),
        event_type: v.optional(v.picklist(['all', 'sms_mo', 'dlr', 'voice_status'])),
        request_method: v.optional(v.picklist(['POST', 'JSON', 'GET']), 'POST'),
      }),
    )
    .output(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
