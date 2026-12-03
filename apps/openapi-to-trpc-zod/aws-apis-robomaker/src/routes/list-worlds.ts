import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldsRouter = t.router({
  postListWorlds: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description: 'Optional filters to limit results. You can use <code>status</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListWorldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
