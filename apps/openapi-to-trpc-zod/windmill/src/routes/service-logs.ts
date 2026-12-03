import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const serviceLogsRouter = t.router({
  getServiceLogsListFiles: t.procedure
    .input(
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        with_error: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          hostname: z.string(),
          mode: z.string(),
          worker_group: z.string().exactOptional(),
          log_ts: z.iso.datetime({ offset: true }),
          file_path: z.string(),
          ok_lines: z.int().exactOptional(),
          err_lines: z.int().exactOptional(),
          json_fmt: z.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceLogsGetLogFilePath: t.procedure.input(z.object({ path: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
