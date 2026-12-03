import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeySchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const apiKeysListRouter = t.router({
  postApiKeysList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          userId: z
            .uuid()
            .meta({ description: 'Filter to keys belonging to this user (admin only).' })
            .exactOptional(),
          query: z
            .string()
            .meta({ description: 'Filter to keys whose name matches this search term.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ApiKeySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
