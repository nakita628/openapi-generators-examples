import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Componentsh0Schema, Tariffh0Schema } from '../components'

const t = initTRPC.create()

export const tariffRouter = t.router({
  getTariffComponents: t.procedure
    .input(
      v.partial(
        v.object({
          zipcode: v.string(),
          email: v.string(),
          kwha: v.pipe(v.number(), v.integer()),
          milliseconds: v.pipe(v.number(), v.integer()),
          wh: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(Componentsh0Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTariffSlph0: t.procedure
    .input(v.partial(v.object({ zipcode: v.string() })))
    .output(v.array(Tariffh0Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
