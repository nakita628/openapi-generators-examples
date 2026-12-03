import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterNameSchema,
  FilterValuesSchema,
  ListImageScanFindingAggregationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ListImageScanFindingAggregationsRouter = t.router({
  postListImageScanFindingAggregations: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        filter: z
          .object({
            name: z
              .intersection(
                FilterNameSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the filter. Filter names are case-sensitive.',
                  }),
              )
              .exactOptional(),
            values: z
              .intersection(
                FilterValuesSchema,
                z
                  .any()
                  .meta({ description: 'The filter values. Filter values are case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
          })
          .exactOptional(),
      }),
    )
    .output(ListImageScanFindingAggregationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
