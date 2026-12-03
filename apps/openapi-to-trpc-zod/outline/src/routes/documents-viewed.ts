import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsViewedRouter = t.router({
  postDocumentsViewed: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          sort: z
            .enum(['updatedAt', 'createdAt'])
            .default('updatedAt')
            .meta({
              description:
                'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
            })
            .exactOptional(),
          direction: z
            .enum(['ASC', 'DESC'])
            .default('DESC')
            .meta({ examples: ['DESC'] })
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
