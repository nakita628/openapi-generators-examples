import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scheduleRouter = t.router({
  getSchedule: t.procedure
    .input(
      z.object({
        channelId: z.string(),
        start: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00'),
        end: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        aliases: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
