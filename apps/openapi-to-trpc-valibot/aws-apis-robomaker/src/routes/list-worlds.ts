import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldsRouter = t.router({
  postListWorlds: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.length(1)),
            v.description('Optional filters to limit results. You can use <code>status</code>.'),
          ),
        }),
      ),
    )
    .output(ListWorldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
