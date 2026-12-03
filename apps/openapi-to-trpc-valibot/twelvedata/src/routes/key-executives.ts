import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetKeyExecutives200ResponseSchema } from '../components'

const t = initTRPC.create()

export const keyExecutivesRouter = t.router({
  getKeyExecutives: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.string(),
          figi: v.string(),
          isin: v.string(),
          cusip: v.string(),
          exchange: v.string(),
          mic_code: v.string(),
          country: v.string(),
        }),
      ),
    )
    .output(GetKeyExecutives200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
