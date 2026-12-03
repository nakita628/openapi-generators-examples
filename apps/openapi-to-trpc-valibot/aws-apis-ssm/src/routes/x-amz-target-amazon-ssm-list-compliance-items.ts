import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComplianceResourceIdListSchema,
  ComplianceResourceTypeListSchema,
  ComplianceStringFilterListSchema,
  ListComplianceItemsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListComplianceItemsRouter = t.router({
  postXAmzTargetAmazonSSMListComplianceItems: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ComplianceStringFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more compliance filters. Use a filter to return a more specific list of results.',
              ),
            ),
          ]),
          ResourceIds: v.intersect([
            ComplianceResourceIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
              ),
            ),
          ]),
          ResourceTypes: v.intersect([
            ComplianceResourceTypeListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListComplianceItemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
