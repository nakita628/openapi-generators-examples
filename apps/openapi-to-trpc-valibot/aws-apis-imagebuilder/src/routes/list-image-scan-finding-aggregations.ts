import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterNameSchema,
  FilterValuesSchema,
  ListImageScanFindingAggregationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ListImageScanFindingAggregationsRouter = t.router({
  postListImageScanFindingAggregations: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          filter: v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  FilterNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case-sensitive.'),
                  ),
                ]),
                values: v.intersect([
                  FilterValuesSchema,
                  v.pipe(
                    v.any(),
                    v.description('The filter values. Filter values are case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
            ),
          ),
        }),
      ),
    )
    .output(ListImageScanFindingAggregationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
