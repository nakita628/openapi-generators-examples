import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeChangeSetHooks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeChangeSetHooks',
    description:
      'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
    successDescription: 'Success',
  })
  .input(
    type({
      ChangeSetName: type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'StackName?': type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'LogicalResourceId?': type('string'),
      Action: type("'DescribeChangeSetHooks'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'DescribeChangeSetHooks'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
