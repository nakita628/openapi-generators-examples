import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  postSchedulesPreview: t.procedure
    .input(
      z.object({
        schedule: z.string(),
        timezone: z.string(),
        cron_version: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.iso.datetime({ offset: true })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
