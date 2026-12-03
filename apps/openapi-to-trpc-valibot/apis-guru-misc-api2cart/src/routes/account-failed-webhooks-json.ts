import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { A2CDateTimeSchema } from '../components'

const t = initTRPC.create()

export const accountFailedWebhooksJsonRouter = t.router({
  getAccountFailedWebhooksJson: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        ids: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              all_failed_webhook: v.string(),
              webhook: v.array(
                v.partial(
                  v.object({
                    entity_id: v.string(),
                    time: A2CDateTimeSchema,
                    webhook_id: v.pipe(v.number(), v.integer()),
                  }),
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
