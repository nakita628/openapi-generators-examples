import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetLogo200ResponseSchema } from '../components'

const t = initTRPC.create()

export const logoRouter = t.router({
  getLogo: t.procedure
    .input(
      v.object({
        symbol: v.string(),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetLogo200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
