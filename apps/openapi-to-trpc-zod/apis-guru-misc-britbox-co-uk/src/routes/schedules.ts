import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItemScheduleListSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      z.object({
        channels: z.array(z.string()),
        date: z.iso.date(),
        hour: z.int32().min(0).max(23),
        duration: z.int32().min(-24).max(24),
        intersect: z.boolean().default(false).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(ItemScheduleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
