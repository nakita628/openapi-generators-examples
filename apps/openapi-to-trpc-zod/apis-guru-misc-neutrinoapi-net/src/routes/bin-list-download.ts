import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const binListDownloadRouter = t.router({
  getBinListDownload: t.procedure
    .input(
      z.object({
        'include-iso3': z.boolean().default(false).exactOptional(),
        'include-8digit': z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.file().default(''))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
