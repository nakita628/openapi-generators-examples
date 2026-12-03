import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListContextsResponseSchema,
  SortContextsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListContextsRouter = t.router({
  postXAmzTargetSageMakerListContexts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SourceUri: z
          .intersection(
            SourceUriSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only contexts with the specified source URI.',
              }),
          )
          .exactOptional(),
        ContextType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({ description: 'A filter that returns only contexts of the specified type.' }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only contexts created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only contexts created on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortContextsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListContextsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
