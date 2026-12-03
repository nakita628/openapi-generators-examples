import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MagazinesQueryOrderbySchema, MagazinesSchema, SearchQuerySortSchema } from '../components'

const t = initTRPC.create()

export const magazinesRouter = t.router({
  getMagazines: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          order_by: MagazinesQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    )
    .output(MagazinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
