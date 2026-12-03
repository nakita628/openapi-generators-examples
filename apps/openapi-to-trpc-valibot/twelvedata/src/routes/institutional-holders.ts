import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetInstitutionalHolders200ResponseSchema } from '../components'

const t = initTRPC.create()

export const institutionalHoldersRouter = t.router({
  getInstitutionalHolders: t.procedure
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
    .output(GetInstitutionalHolders200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
