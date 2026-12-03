import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListOpsItemRelatedItemsResponseSchema,
  OpsItemIdSchema,
  OpsItemRelatedItemsFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsItemRelatedItemsRouter = t.router({
  postXAmzTargetAmazonSSMListOpsItemRelatedItems: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          OpsItemId: v.intersect([
            OpsItemIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the OpsItem for which you want to list all related-item resources.',
              ),
            ),
          ]),
          Filters: v.intersect([
            OpsItemRelatedItemsFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListOpsItemRelatedItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
