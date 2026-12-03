import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, ShareSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const sharesListRouter = t.router({
  postSharesList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          query: z
            .string()
            .meta({ description: 'Filter to shared documents matching a search query' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ShareSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
