import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConcurrencySchema } from '../components'

export const put20171031FunctionsFunctionNameConcurrency = os
  .route({
    method: 'PUT',
    path: '/2017-10-31/functions/{FunctionName}/concurrency',
    description:
      '<p>Sets the maximum number of simultaneous executions for a function, and reserves capacity for that concurrency level.</p> <p>Concurrency settings apply to the function as a whole, including all published versions and the unpublished version. Reserving concurrency both ensures that your function has capacity to process the specified number of events simultaneously, and prevents it from scaling beyond that level. Use <a>GetFunction</a> to see the current setting for a function.</p> <p>Use <a>GetAccountSettings</a> to see your Regional concurrency limit. You can reserve concurrency for as many functions as you like, as long as you leave at least 100 simultaneous executions unreserved for functions that aren\'t configured with a per-function limit. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-scaling.html">Lambda function scaling</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      ReservedConcurrentExecutions: type('number.integer >= 0').describe(
        'The number of simultaneous executions to reserve for the function.',
      ),
    }),
  )
  .output(ConcurrencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20171031FunctionsFunctionNameConcurrency = os
  .route({
    method: 'DELETE',
    path: '/2017-10-31/functions/{FunctionName}/concurrency',
    description: 'Removes a concurrent execution limit from a function.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
