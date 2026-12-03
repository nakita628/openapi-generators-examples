import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentFilterSchema, DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsSearchRouter = t.router({
  postDocumentsSearch: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          query: z
            .string()
            .meta({ examples: ['hiring'] })
            .exactOptional(),
          filters: z
            .array(DocumentFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({
              description:
                'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({
              description:
                'A collection to search within. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          documentId: z
            .uuid()
            .meta({
              description:
                'A document to search within. Deprecated – prefer the `filters` parameter.',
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
              examples: ['month'],
              deprecated: true,
            })
            .exactOptional(),
          shareId: z
            .string()
            .meta({
              description: 'Filter results to the collection or document referenced by the shareId',
            })
            .exactOptional(),
          snippetMinWords: z
            .number()
            .default(20)
            .meta({ description: 'Minimum number of words to show in search result snippets' })
            .exactOptional(),
          snippetMaxWords: z
            .number()
            .default(30)
            .meta({ description: 'Maximum number of words to show in search result snippets' })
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
        data: z
          .array(
            z.object({
              context: z
                .string()
                .meta({
                  description:
                    'A short snippet of context from the document that includes the search query.',
                  examples: ['At Acme Inc our hiring practices are inclusive'],
                })
                .exactOptional(),
              ranking: z
                .float32()
                .meta({
                  description: 'The ranking used to order search results based on relevance.',
                  examples: [1.1844109],
                })
                .exactOptional(),
              document: DocumentSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
