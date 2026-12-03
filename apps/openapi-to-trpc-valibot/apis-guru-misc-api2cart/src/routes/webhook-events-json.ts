import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhookEventsJsonRouter = t.router({
  getWebhookEventsJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              events: v.array(
                v.partial(
                  v.object({ action: v.string(), entity: v.string(), webhook_name: v.string() }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
