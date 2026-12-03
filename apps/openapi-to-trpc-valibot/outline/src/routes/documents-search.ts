import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentFilterSchema, DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsSearchRouter = t.router({
  postDocumentsSearch: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.object({
          query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hiring'] }))),
          filters: v.optional(
            v.pipe(
              v.array(DocumentFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
              ),
            ),
          ),
          userId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          collectionId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'A collection to search within. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          documentId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'A document to search within. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          statusFilter: v.optional(
            v.pipe(
              v.array(v.picklist(['draft', 'archived', 'published'])),
              v.description(
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          dateFilter: v.optional(
            v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description(
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              ),
              v.metadata({ examples: ['month'], deprecated: true }),
            ),
          ),
          shareId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Filter results to the collection or document referenced by the shareId',
              ),
            ),
          ),
          snippetMinWords: v.pipe(
            v.optional(v.number(), 20),
            v.description('Minimum number of words to show in search result snippets'),
          ),
          snippetMaxWords: v.pipe(
            v.optional(v.number(), 30),
            v.description('Maximum number of words to show in search result snippets'),
          ),
          sort: v.optional(
            v.pipe(
              v.picklist(['relevance', 'createdAt', 'updatedAt', 'title']),
              v.description('Specifies the attributes by which search results will be sorted'),
            ),
          ),
          direction: v.optional(
            v.pipe(
              v.picklist(['ASC', 'DESC']),
              v.description('Specifies the sort order with respect to sort field'),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                context: v.pipe(
                  v.string(),
                  v.description(
                    'A short snippet of context from the document that includes the search query.',
                  ),
                  v.metadata({ examples: ['At Acme Inc our hiring practices are inclusive'] }),
                ),
                ranking: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The ranking used to order search results based on relevance.'),
                  v.metadata({ examples: [1.1844109] }),
                ),
                document: DocumentSchema,
              }),
            ),
          ),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
