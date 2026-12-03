import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DnsRecordEntitySchema } from '../components'

const t = initTRPC.create()

export const dnsRecordsRouter = t.router({
  getDnsRecords: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(DnsRecordEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
