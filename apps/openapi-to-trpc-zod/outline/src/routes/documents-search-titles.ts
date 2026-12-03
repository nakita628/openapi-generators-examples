import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentFilterSchema, DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsSearchTitlesRouter = t.router({
  postDocumentsSearchTitles: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          query: z.string().meta({ description: 'Search query to match against document titles' }),
          filters: z
            .array(DocumentFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({
              description:
                'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({
              description:
                'Filter results based on user. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          documentId: z
            .uuid()
            .meta({
              description:
                'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          statusFilter: z
            .array(z.enum(['draft', 'archived', 'published']))
            .meta({
              description:
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          dateFilter: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({
              description:
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              deprecated: true,
            })
            .exactOptional(),
          shareId: z
            .string()
            .meta({
              description:
                'Filter results for the collection or document referenced by the shareId',
            })
            .exactOptional(),
          sort: z
            .enum(['relevance', 'createdAt', 'updatedAt', 'title'])
            .meta({
              description: 'Specifies the attributes by which search results will be sorted',
            })
            .exactOptional(),
          direction: z
            .enum(['ASC', 'DESC'])
            .meta({ description: 'Specifies the sort order with respect to sort field' })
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
