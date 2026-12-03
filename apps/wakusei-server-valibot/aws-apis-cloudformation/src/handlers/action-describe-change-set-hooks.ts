import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeChangeSetHooks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeChangeSetHooks',
    description:
      'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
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
      LogicalResourceId: v.optional(v.string()),
      Action: v.literal('DescribeChangeSetHooks'),
      Version: v.literal('2010-05-15'),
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
    v.object({ Action: v.literal('DescribeChangeSetHooks'), Version: v.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
