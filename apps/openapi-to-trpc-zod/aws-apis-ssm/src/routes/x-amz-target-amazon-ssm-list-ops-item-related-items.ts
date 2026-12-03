import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListOpsItemRelatedItemsResponseSchema,
  OpsItemIdSchema,
  OpsItemRelatedItemsFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsItemRelatedItemsRouter = t.router({
  postXAmzTargetAmazonSSMListOpsItemRelatedItems: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OpsItemId: z
          .intersection(
            OpsItemIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the OpsItem for which you want to list all related-item resources.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            OpsItemRelatedItemsFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOpsItemRelatedItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
