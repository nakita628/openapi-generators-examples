import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseResourceIdSchema,
  ComplianceTypesSchema,
  DescribeComplianceByResourceResponseSchema,
  StringWithCharLimit256Schema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeComplianceByResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource',
    description:
      "<p>Indicates whether the specified Amazon Web Services resources are compliant. If a resource is noncompliant, this action returns the number of Config rules that the resource does not comply with.</p> <p>A resource is compliant if it complies with all the Config rules that evaluate it. It is noncompliant if it does not comply with one or more of these rules.</p> <p>If Config has no current evaluation results for the resource, it returns <code>INSUFFICIENT_DATA</code>. This result might indicate one of the following conditions about the rules that evaluate the resource:</p> <ul> <li> <p>Config has never invoked an evaluation for the rule. To check whether it has, use the <code>DescribeConfigRuleEvaluationStatus</code> action to get the <code>LastSuccessfulInvocationTime</code> and <code>LastFailedInvocationTime</code>.</p> </li> <li> <p>The rule's Lambda function is failing to send evaluation results to Config. Verify that the role that you assigned to your configuration recorder includes the <code>config:PutEvaluations</code> permission. If the rule is a custom rule, verify that the Lambda execution role includes the <code>config:PutEvaluations</code> permission.</p> </li> <li> <p>The rule's Lambda function has returned <code>NOT_APPLICABLE</code> for all evaluation results. This can occur if the resources were deleted or removed from the rule's scope.</p> </li> </ul>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
