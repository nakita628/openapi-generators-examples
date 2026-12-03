import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.partial(
        v.object({
          sort: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          q: v.string(),
        }),
      ),
    )
    .output(v.array(SearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
