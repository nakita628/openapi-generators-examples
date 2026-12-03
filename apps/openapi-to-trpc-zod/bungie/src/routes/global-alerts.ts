import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GlobalAlertSchema } from '../components'

const t = initTRPC.create()

export const GlobalAlertsRouter = t.router({
  getGlobalAlerts: t.procedure
    .input(z.object({ includestreaming: z.boolean().exactOptional() }))
    .output(
      z.object({
        Response: z.array(GlobalAlertSchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
