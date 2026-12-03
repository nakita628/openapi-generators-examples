import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const documentsDraftsRouter = t.router({
  postDocumentsDrafts: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          collectionId: z
            .uuid()
            .meta({ description: 'A collection to search within' })
            .exactOptional(),
          dateFilter: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({
              description:
                'Any documents that have not been updated within the specified period will be filtered out',
              examples: ['month'],
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
