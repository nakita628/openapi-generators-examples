import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuotaSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  getQuotaEntity: t.procedure
    .input(v.object({ entity: v.string() }))
    .output(QuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuota: t.procedure.output(v.partial(v.object({ quotas: v.array(QuotaSchema) }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
