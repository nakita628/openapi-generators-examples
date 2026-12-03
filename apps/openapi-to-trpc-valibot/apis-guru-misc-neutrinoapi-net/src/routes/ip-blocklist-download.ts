import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ipBlocklistDownloadRouter = t.router({
  getIpBlocklistDownload: t.procedure
    .input(
      v.object({
        format: v.optional(v.string(), 'csv'),
        'include-vpn': v.optional(v.boolean(), false),
        cidr: v.optional(v.boolean(), false),
        ip6: v.optional(v.boolean(), false),
      }),
    )
    .output(v.optional(v.file(), ''))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
