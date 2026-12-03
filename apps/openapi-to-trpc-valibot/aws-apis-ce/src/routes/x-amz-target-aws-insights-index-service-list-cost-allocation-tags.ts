import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Status: v.intersect([
            CostAllocationTagStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'The status of cost allocation tag keys that are returned for this request. ',
              ),
            ),
          ]),
          TagKeys: v.intersect([
            CostAllocationTagKeyListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The list of cost allocation tag keys that are returned for this request. ',
              ),
            ),
          ]),
          Type: v.intersect([
            CostAllocationTagTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCostAllocationTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
