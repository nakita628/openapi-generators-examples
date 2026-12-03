import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PositionSchema } from '../components'

const t = initTRPC.create()

export const creatorRolesRouter = t.router({
  getCreatorRoles: t.procedure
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
        results: v.array(PositionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
