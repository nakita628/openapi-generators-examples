import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListHumanTaskUisResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHumanTaskUisRouter = t.router({
  postXAmzTargetSageMakerListHumanTaskUis: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only human task user interfaces that were created before the specified timestamp.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListHumanTaskUisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
