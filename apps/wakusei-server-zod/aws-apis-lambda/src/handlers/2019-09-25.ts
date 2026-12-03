import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128)
        .exactOptional(),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128)
        .exactOptional(),
      MaximumRetryAttempts: z
        .int()
        .min(0)
        .max(2)
        .meta({
          description: 'The maximum number of times to retry when the function returns an error.',
        })
        .exactOptional(),
      MaximumEventAgeInSeconds: z
        .int()
        .min(60)
        .max(21600)
        .meta({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        })
        .exactOptional(),
      DestinationConfig: z
        .object({
          OnSuccess: z
            .intersection(
              OnSuccessSchema,
              z
                .any()
                .meta({ description: 'The destination configuration for successful invocations.' }),
            )
            .exactOptional(),
          OnFailure: z
            .intersection(
              OnFailureSchema,
              z
                .any()
                .meta({ description: 'The destination configuration for failed invocations.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A configuration object that specifies the destination of an event after Lambda processes it.',
        })
        .exactOptional(),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128)
        .exactOptional(),
      MaximumRetryAttempts: z
        .int()
        .min(0)
        .max(2)
        .meta({
          description: 'The maximum number of times to retry when the function returns an error.',
        })
        .exactOptional(),
      MaximumEventAgeInSeconds: z
        .int()
        .min(60)
        .max(21600)
        .meta({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        })
        .exactOptional(),
      DestinationConfig: z
        .object({
          OnSuccess: z
            .intersection(
              OnSuccessSchema,
              z
                .any()
                .meta({ description: 'The destination configuration for successful invocations.' }),
            )
            .exactOptional(),
          OnFailure: z
            .intersection(
              OnFailureSchema,
              z
                .any()
                .meta({ description: 'The destination configuration for failed invocations.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A configuration object that specifies the destination of an event after Lambda processes it.',
        })
        .exactOptional(),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128)
        .exactOptional(),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Marker: z.string().exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
    }),
  )
  .output(ListFunctionEventInvokeConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
