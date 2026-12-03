import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeChangeSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeChangeSet',
    description:
      'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ChangeSetName: z
        .string()
        .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .min(1)
        .max(1600),
      StackName: z
        .string()
        .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .min(1)
        .exactOptional(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('DescribeChangeSet'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('DescribeChangeSet'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
