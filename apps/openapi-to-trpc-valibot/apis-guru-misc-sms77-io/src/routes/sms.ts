import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(
      v.object({
        text: v.string(),
        to: v.string(),
        from: v.optional(v.string()),
        foreign_id: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
        label: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
        udh: v.optional(v.string()),
        delay: v.optional(v.string()),
        debug: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        no_reload: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        unicode: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        flash: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        utf8: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        details: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        return_msg_id: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        json: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
        performance_tracking: v.optional(v.union([v.literal(1), v.literal(0)]), 0),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
