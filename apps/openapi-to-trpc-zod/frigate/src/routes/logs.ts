import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsService: t.procedure
    .input(
      z.object({
        service: z.enum(['frigate', 'nginx', 'go2rtc']),
        download: z.union([z.string(), z.null()]).exactOptional(),
        stream: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
        start: z.union([z.int(), z.null()]).default(0).exactOptional(),
        end: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
