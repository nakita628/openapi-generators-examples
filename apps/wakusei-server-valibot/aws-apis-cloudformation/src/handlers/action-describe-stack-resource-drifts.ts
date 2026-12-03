import { os } from '@orpc/server'
import * as v from 'valibot'
import { StackResourceDriftStatusSchema } from '../components'

export const getActionDescribeStackResourceDrifts = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackResourceDrifts',
    description:
      "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.pipe(
        v.string(),
        v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
        v.minCodePoints(1),
      ),
      StackResourceDriftStatusFilters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StackResourceDriftStatusSchema),
          v.minLength(1),
          v.maxLength(4),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      Action: v.literal('DescribeStackResourceDrifts'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackResourceDrifts = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackResourceDrifts',
    description:
      "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeStackResourceDrifts'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
