import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FunctionEventInvokeConfigSchema,
  ListFunctionEventInvokeConfigsResponseSchema,
  OnFailureSchema,
  OnSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const _20190925Router = t.router({
  get20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    )
    .output(FunctionEventInvokeConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        MaximumRetryAttempts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
            v.description(
              'The maximum number of times to retry when the function returns an error.',
            ),
          ),
        ),
        MaximumEventAgeInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(21600)),
            v.description(
              'The maximum age of a request that Lambda sends to a function for processing.',
            ),
          ),
        ),
        DestinationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                OnSuccess: v.intersect([
                  OnSuccessSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for successful invocations.'),
                  ),
                ]),
                OnFailure: v.intersect([
                  OnFailureSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for failed invocations.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A configuration object that specifies the destination of an event after Lambda processes it.',
            ),
          ),
        ),
      }),
    )
    .output(FunctionEventInvokeConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        MaximumRetryAttempts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
            v.description(
              'The maximum number of times to retry when the function returns an error.',
            ),
          ),
        ),
        MaximumEventAgeInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(21600)),
            v.description(
              'The maximum age of a request that Lambda sends to a function for processing.',
            ),
          ),
        ),
        DestinationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                OnSuccess: v.intersect([
                  OnSuccessSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for successful invocations.'),
                  ),
                ]),
                OnFailure: v.intersect([
                  OnFailureSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for failed invocations.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A configuration object that specifies the destination of an event after Lambda processes it.',
            ),
          ),
        ),
      }),
    )
    .output(FunctionEventInvokeConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20190925FunctionsFunctionNameEventInvokeConfigList: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
      }),
    )
    .output(ListFunctionEventInvokeConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
