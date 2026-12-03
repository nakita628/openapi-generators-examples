import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStackEvents = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackEvents',
    description:
      '<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack\'s event history, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string().exactOptional(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('DescribeStackEvents'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackEvents = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackEvents',
    description:
      '<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack\'s event history, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeStackEvents'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
