import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActivitiesSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
