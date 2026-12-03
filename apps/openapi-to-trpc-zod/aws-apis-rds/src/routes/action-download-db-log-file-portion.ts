import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDownloadDBLogFilePortionRouter = t.router({
  getActionDownloadDBLogFilePortion: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        LogFileName: z.string(),
        Marker: z.string().exactOptional(),
        NumberOfLines: z.int().exactOptional(),
        Action: z.literal('DownloadDBLogFilePortion'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDownloadDBLogFilePortion: t.procedure
    .input(
      z.object({
        NumberOfLines: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DownloadDBLogFilePortion'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
