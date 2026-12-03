import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, ViewSchema } from '../components'

const t = initTRPC.create()

export const viewsListRouter = t.router({
  postViewsList: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          documentId: z.uuid().meta({ description: 'The document ID to retrieve views for' }),
          includeSuspended: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether to include views from suspended users' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ViewSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
