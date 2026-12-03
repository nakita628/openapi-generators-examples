import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          filters: z
            .array(CollectionFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            })
            .exactOptional(),
          query: z
            .string()
            .meta({
              description:
                'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          statusFilter: z
            .array(CollectionStatusSchema)
            .meta({
              description:
                'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(CollectionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
