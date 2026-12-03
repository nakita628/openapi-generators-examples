import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeveloperSchema, DeveloperSingleSchema } from '../components'

const t = initTRPC.create()

export const developersRouter = t.router({
  getDevelopers: t.procedure
    .input(
      v.partial(
        v.object({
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
        results: v.array(DeveloperSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevelopersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeveloperSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
