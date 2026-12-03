import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ComplianceStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more compliance filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
        ResourceIds: z
          .intersection(
            ComplianceResourceIdListSchema,
            z
              .any()
              .meta({
                description:
                  'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
              }),
          )
          .exactOptional(),
        ResourceTypes: z
          .intersection(
            ComplianceResourceTypeListSchema,
            z
              .any()
              .meta({
                description:
                  'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComplianceItemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
