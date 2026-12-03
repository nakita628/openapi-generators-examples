import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CRMResponseSchema } from '../components'

const t = initTRPC.create()

export const crmCheckRouter = t.router({
  getCrmCheckCarVin: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vin: z.string().min(10),
        sale_date: z.string().min(8),
      }),
    )
    .output(CRMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
