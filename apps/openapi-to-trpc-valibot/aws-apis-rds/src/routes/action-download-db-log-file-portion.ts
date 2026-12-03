import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDownloadDBLogFilePortionRouter = t.router({
  getActionDownloadDBLogFilePortion: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        LogFileName: v.string(),
        Marker: v.optional(v.string()),
        NumberOfLines: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('DownloadDBLogFilePortion'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDownloadDBLogFilePortion: t.procedure
    .input(
      v.object({
        NumberOfLines: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DownloadDBLogFilePortion'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
