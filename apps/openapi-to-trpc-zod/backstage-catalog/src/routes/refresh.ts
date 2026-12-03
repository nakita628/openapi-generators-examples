import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const refreshRouter = t.router({
  postRefresh: t.procedure
    .input(
      z
        .strictObject({
          authorizationToken: z.string().exactOptional(),
          entityRef: z
            .string()
            .meta({ description: 'The reference to a single entity that should be refreshed' }),
        })
        .meta({ description: 'Options for requesting a refresh of entities in the catalog.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
