import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListChangeSets = os
  .route({
    method: 'GET',
    path: '/#Action=ListChangeSets',
    description:
      'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: type("'ListChangeSets'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListChangeSets = os
  .route({
    method: 'POST',
    path: '/#Action=ListChangeSets',
    description:
      'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      Action: type("'ListChangeSets'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
