import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          ResourceType: v.intersect([
            StringWithCharLimit256Schema,
            v.pipe(
              v.any(),
              v.description(
                'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
              ),
            ),
          ]),
          ResourceId: v.intersect([
            BaseResourceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
              ),
            ),
          ]),
          ComplianceTypes: v.intersect([
            ComplianceTypesSchema,
            v.pipe(v.any(), v.description('Filters the results by compliance.')),
          ]),
        }),
      ),
    )
    .output(DescribeComplianceByResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
