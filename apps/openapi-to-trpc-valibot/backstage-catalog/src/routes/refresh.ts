import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const refreshRouter = t.router({
  postRefresh: t.procedure
    .input(
      v.pipe(
        v.strictObject({
          authorizationToken: v.optional(v.string()),
          entityRef: v.pipe(
            v.string(),
            v.description('The reference to a single entity that should be refreshed'),
          ),
        }),
        v.description('Options for requesting a refresh of entities in the catalog.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
