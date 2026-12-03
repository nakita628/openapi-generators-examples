import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionFilterSchema,
  CollectionSchema,
  CollectionStatusSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsListRouter = t.router({
  postCollectionsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            filters: v.pipe(
              v.array(CollectionFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
              ),
            ),
            query: v.pipe(
              v.string(),
              v.description(
                'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            statusFilter: v.pipe(
              v.array(CollectionStatusSchema),
              v.description(
                'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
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
          data: v.array(CollectionSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
