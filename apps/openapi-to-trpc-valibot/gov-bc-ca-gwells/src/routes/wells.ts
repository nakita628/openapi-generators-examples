import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

const t = initTRPC.create()

export const wellsRouter = t.router({
  getWells: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(WellListSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsTags: t.procedure
    .input(v.partial(v.object({ search: v.string(), ordering: v.string() })))
    .output(v.array(WellTagSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsTagFiles: t.procedure
    .input(v.object({ tag: v.string() }))
    .output(
      v.partial(
        v.object({
          private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
          public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsWellTagNumber: t.procedure
    .input(v.object({ well_tag_number: v.pipe(v.number(), v.integer()) }))
    .output(WellDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
