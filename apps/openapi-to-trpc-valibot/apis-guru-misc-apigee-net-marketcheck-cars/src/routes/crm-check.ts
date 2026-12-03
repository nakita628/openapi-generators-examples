import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CRMResponseSchema } from '../components'

const t = initTRPC.create()

export const crmCheckRouter = t.router({
  getCrmCheckCarVin: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        sale_date: v.pipe(v.string(), v.minCodePoints(8)),
      }),
    )
    .output(CRMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
