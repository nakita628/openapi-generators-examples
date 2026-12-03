import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const binListDownloadRouter = t.router({
  getBinListDownload: t.procedure
    .input(
      v.object({
        'include-iso3': v.optional(v.boolean(), false),
        'include-8digit': v.optional(v.boolean(), false),
      }),
    )
    .output(v.optional(v.file(), ''))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
