import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FunctionEventInvokeConfigSchema,
  ListFunctionEventInvokeConfigsResponseSchema,
  OnFailureSchema,
  OnSuccessSchema,
} from '../components'

export const get20190925FunctionsFunctionNameEventInvokeConfig = os
  .route({
    method: 'GET',
    path: '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    description:
      '<p>Retrieves the configuration for asynchronous invocation for a function, version, or alias.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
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
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(FunctionEventInvokeConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20190925FunctionsFunctionNameEventInvokeConfig = os
  .route({
    method: 'POST',
    path: '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    description:
      '<p>Updates the configuration for asynchronous invocation for a function, version, or alias.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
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
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'MaximumRetryAttempts?': type('number.integer >= 0 & number.integer <= 2').describe(
        'The maximum number of times to retry when the function returns an error.',
      ),
      'MaximumEventAgeInSeconds?': type('number.integer >= 60 & number.integer <= 21600').describe(
        'The maximum age of a request that Lambda sends to a function for processing.',
      ),
      'DestinationConfig?': type({
        'OnSuccess?': type(OnSuccessSchema).and(
          type('unknown').describe('The destination configuration for successful invocations.'),
        ),
        'OnFailure?': type(OnFailureSchema).and(
          type('unknown').describe('The destination configuration for failed invocations.'),
        ),
      }).describe(
        'A configuration object that specifies the destination of an event after Lambda processes it.',
      ),
    }),
  )
  .output(FunctionEventInvokeConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20190925FunctionsFunctionNameEventInvokeConfig = os
  .route({
    method: 'PUT',
    path: '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    description:
      '<p>Configures options for <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html">asynchronous invocation</a> on a function, version, or alias. If a configuration already exists for a function, version, or alias, this operation overwrites it. If you exclude any settings, they are removed. To set one option without affecting existing settings for other options, use <a>UpdateFunctionEventInvokeConfig</a>.</p> <p>By default, Lambda retries an asynchronous invocation twice if the function returns an error. It retains events in a queue for up to six hours. When an event fails all processing attempts or stays in the asynchronous invocation queue for too long, Lambda discards it. To retain discarded events, configure a dead-letter queue with <a>UpdateFunctionConfiguration</a>.</p> <p>To send an invocation record to a queue, topic, function, or event bus, specify a <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-async-destinations">destination</a>. You can configure separate destinations for successful invocations (on-success) and events that fail all processing attempts (on-failure). You can configure destinations in addition to or instead of a dead-letter queue.</p>',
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
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'MaximumRetryAttempts?': type('number.integer >= 0 & number.integer <= 2').describe(
        'The maximum number of times to retry when the function returns an error.',
      ),
      'MaximumEventAgeInSeconds?': type('number.integer >= 60 & number.integer <= 21600').describe(
        'The maximum age of a request that Lambda sends to a function for processing.',
      ),
      'DestinationConfig?': type({
        'OnSuccess?': type(OnSuccessSchema).and(
          type('unknown').describe('The destination configuration for successful invocations.'),
        ),
        'OnFailure?': type(OnFailureSchema).and(
          type('unknown').describe('The destination configuration for failed invocations.'),
        ),
      }).describe(
        'A configuration object that specifies the destination of an event after Lambda processes it.',
      ),
    }),
  )
  .output(FunctionEventInvokeConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20190925FunctionsFunctionNameEventInvokeConfig = os
  .route({
    method: 'DELETE',
    path: '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    description:
      '<p>Deletes the configuration for asynchronous invocation for a function, version, or alias.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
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
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20190925FunctionsFunctionNameEventInvokeConfigList = os
  .route({
    method: 'GET',
    path: '/2019-09-25/functions/{FunctionName}/event-invoke-config/list',
    description:
      '<p>Retrieves a list of configurations for asynchronous invocation for a function.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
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
      'Marker?': type('string'),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(ListFunctionEventInvokeConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
