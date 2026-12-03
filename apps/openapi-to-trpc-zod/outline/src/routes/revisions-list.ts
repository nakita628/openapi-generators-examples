import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, RevisionSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const revisionsListRouter = t.router({
  postRevisionsList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          documentId: z
            .uuid()
            .meta({ description: 'The document ID to retrieve revisions for' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(RevisionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
