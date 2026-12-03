import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GlobalAlertSchema } from '../components'

const t = initTRPC.create()

export const GlobalAlertsRouter = t.router({
  getGlobalAlerts: t.procedure
    .input(v.partial(v.object({ includestreaming: v.boolean() })))
    .output(
      v.partial(
        v.object({
          Response: v.array(GlobalAlertSchema),
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
