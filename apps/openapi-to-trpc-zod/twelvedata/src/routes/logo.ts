import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetLogo200ResponseSchema } from '../components'

const t = initTRPC.create()

export const logoRouter = t.router({
  getLogo: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(GetLogo200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
