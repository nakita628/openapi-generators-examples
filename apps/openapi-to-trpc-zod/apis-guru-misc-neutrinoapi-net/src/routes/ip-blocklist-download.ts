import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ipBlocklistDownloadRouter = t.router({
  getIpBlocklistDownload: t.procedure
    .input(
      z.object({
        format: z.string().default('csv').exactOptional(),
        'include-vpn': z.boolean().default(false).exactOptional(),
        cidr: z.boolean().default(false).exactOptional(),
        ip6: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.file().default(''))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
