import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeChangeSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeChangeSet',
    description:
      'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ChangeSetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
        v.minCodePoints(1),
        v.maxCodePoints(1600),
      ),
      StackName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      Action: v.literal('DescribeChangeSet'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeChangeSet = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeChangeSet',
    description:
      'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DescribeChangeSet'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
