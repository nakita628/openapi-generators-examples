import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetFundHolders200ResponseSchema } from '../components'

const t = initTRPC.create()

export const fundHoldersRouter = t.router({
  getFundHolders: t.procedure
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
    .output(GetFundHolders200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
