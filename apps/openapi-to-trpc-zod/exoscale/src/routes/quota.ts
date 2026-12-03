import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuotaSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  getQuotaEntity: t.procedure
    .input(z.object({ entity: z.string() }))
    .output(QuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuota: t.procedure
    .output(z.object({ quotas: z.array(QuotaSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
