import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StoreSchema, StoreSingleSchema } from '../components'

const t = initTRPC.create()

export const storesRouter = t.router({
  getStores: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(StoreSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(StoreSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
