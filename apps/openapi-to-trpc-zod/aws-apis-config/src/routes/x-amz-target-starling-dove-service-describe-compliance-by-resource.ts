import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseResourceIdSchema,
  ComplianceTypesSchema,
  DescribeComplianceByResourceResponseSchema,
  StringWithCharLimit256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeComplianceByResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeComplianceByResource: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceType: z
          .intersection(
            StringWithCharLimit256Schema,
            z
              .any()
              .meta({
                description:
                  'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
              }),
          )
          .exactOptional(),
        ResourceId: z
          .intersection(
            BaseResourceIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
              }),
          )
          .exactOptional(),
        ComplianceTypes: z
          .intersection(
            ComplianceTypesSchema,
            z.any().meta({ description: 'Filters the results by compliance.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeComplianceByResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
