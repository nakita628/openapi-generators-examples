import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

const t = initTRPC.create()

export const aquifersRouter = t.router({
  getAquifers: t.procedure
    .input(
      v.partial(
        v.object({
          aquifer_id: v.number(),
          ordering: v.string(),
          search: v.string(),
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
        results: v.array(AquiferSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersNames: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .output(v.array(AquiferSerializerBasicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferId: t.procedure
    .input(v.object({ aquifer_id: v.pipe(v.number(), v.integer()) }))
    .output(AquiferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferIdFiles: t.procedure
    .input(v.object({ aquifer_id: v.string() }))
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
})
