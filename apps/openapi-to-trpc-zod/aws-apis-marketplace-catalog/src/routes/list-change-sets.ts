import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterSchema,
  ListChangeSetsResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ListChangeSetsRouter = t.router({
  postListChangeSets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
        FilterList: z
          .array(FilterSchema)
          .min(1)
          .max(8)
          .meta({ description: 'An array of filter objects.' })
          .exactOptional(),
        Sort: z
          .object({
            SortBy: z
              .intersection(
                SortBySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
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
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListChangeSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
