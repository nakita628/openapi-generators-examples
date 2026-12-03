import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, SortingSchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesListRouter = t.router({
  postTemplatesList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          collectionId: z
            .uuid()
            .meta({ description: 'Optionally filter to a specific collection' })
            .exactOptional(),
          query: z
            .string()
            .meta({ description: 'Search query to filter templates by title' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(TemplateSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
