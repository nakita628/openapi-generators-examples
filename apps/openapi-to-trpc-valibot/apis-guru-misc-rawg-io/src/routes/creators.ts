import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PersonSchema, PersonSingleSchema } from '../components'

const t = initTRPC.create()

export const creatorsRouter = t.router({
  getCreators: t.procedure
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
        results: v.array(PersonSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreatorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PersonSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
