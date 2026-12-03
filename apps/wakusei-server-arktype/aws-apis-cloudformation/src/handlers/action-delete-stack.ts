import { os } from '@orpc/server'
import { type } from 'arktype'
import { LogicalResourceIdSchema } from '../components'

export const getActionDeleteStack = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteStack',
    description:
      "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
    successDescription: 'Success',
  })
  .input(
    type({
      StackName: type('string'),
      'RetainResources?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LogicalResourceIdSchema).array(),
      ),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'DeleteStack'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteStack = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteStack',
    description:
      "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteStack'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
