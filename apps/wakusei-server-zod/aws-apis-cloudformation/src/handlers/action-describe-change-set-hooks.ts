import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeChangeSetHooks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeChangeSetHooks',
    description:
      'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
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
      LogicalResourceId: z.string().exactOptional(),
      Action: z.literal('DescribeChangeSetHooks'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeChangeSetHooks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeChangeSetHooks',
    description:
      'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeChangeSetHooks'), Version: z.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
