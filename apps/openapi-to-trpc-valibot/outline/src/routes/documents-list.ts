import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocumentFilterSchema,
  DocumentSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const documentsListRouter = t.router({
  postDocumentsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            filters: v.pipe(
              v.array(DocumentFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
              ),
            ),
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            userId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            backlinkDocumentId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            parentDocumentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            statusFilter: v.pipe(
              v.array(v.picklist(['draft', 'archived', 'published'])),
              v.description(
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
