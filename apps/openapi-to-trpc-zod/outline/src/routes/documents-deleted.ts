import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentSchema,
  DocumentsDeletedFilterSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const documentsDeletedRouter = t.router({
  postDocumentsDeleted: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          filters: z
            .array(DocumentsDeletedFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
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
