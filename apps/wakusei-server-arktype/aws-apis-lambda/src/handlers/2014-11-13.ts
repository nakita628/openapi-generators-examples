import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvokeAsyncResponseSchema } from '../components'

export const post20141113FunctionsFunctionNameInvokeAsync = os
  .route({
    method: 'POST',
    path: '/2014-11-13/functions/{FunctionName}/invoke-async/',
    description:
      '<important> <p>For asynchronous function invocation, use <a>Invoke</a>.</p> </important> <p>Invokes a function asynchronously.</p>',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
      InvokeArgs: type('string').describe(
        'The JSON that you want to provide to your Lambda function as input.',
      ),
    }),
  )
  .output(InvokeAsyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
