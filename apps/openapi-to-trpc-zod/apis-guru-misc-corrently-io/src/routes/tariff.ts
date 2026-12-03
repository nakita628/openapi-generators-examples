import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Componentsh0Schema, Tariffh0Schema } from '../components'

const t = initTRPC.create()

export const tariffRouter = t.router({
  getTariffComponents: t.procedure
    .input(
      z.object({
        zipcode: z.string().exactOptional(),
        email: z.string().exactOptional(),
        kwha: z.int().exactOptional(),
        milliseconds: z.int().exactOptional(),
        wh: z.int().exactOptional(),
      }),
    )
    .output(Componentsh0Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTariffSlph0: t.procedure
    .input(z.object({ zipcode: z.string().exactOptional() }))
    .output(z.array(Tariffh0Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
