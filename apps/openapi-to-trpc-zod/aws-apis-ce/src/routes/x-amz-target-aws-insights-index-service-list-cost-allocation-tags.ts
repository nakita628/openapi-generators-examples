import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CostAllocationTagKeyListSchema,
  CostAllocationTagStatusSchema,
  CostAllocationTagTypeSchema,
  ListCostAllocationTagsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListCostAllocationTagsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceListCostAllocationTags: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            CostAllocationTagStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The status of cost allocation tag keys that are returned for this request. ',
              }),
          )
          .exactOptional(),
        TagKeys: z
          .intersection(
            CostAllocationTagKeyListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of cost allocation tag keys that are returned for this request. ',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            CostAllocationTagTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCostAllocationTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
