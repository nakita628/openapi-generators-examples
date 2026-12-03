import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetFunctionConcurrencyResponseSchema,
  GetProvisionedConcurrencyConfigResponseSchema,
  ListProvisionedConcurrencyConfigsResponseSchema,
  PutProvisionedConcurrencyConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20190930Router = t.router({
  get20190930FunctionsFunctionNameProvisionedConcurrencyQualifier: t.procedure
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
        Qualifier: v.pipe(
          v.string(),
          v.regex(/(|[a-zA-Z0-9$_-]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetProvisionedConcurrencyConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20190930FunctionsFunctionNameProvisionedConcurrencyQualifier: t.procedure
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
        Qualifier: v.pipe(
          v.string(),
          v.regex(/(|[a-zA-Z0-9$_-]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        ProvisionedConcurrentExecutions: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The amount of provisioned concurrency to allocate for the version or alias.',
          ),
        ),
      }),
    )
    .output(PutProvisionedConcurrencyConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20190930FunctionsFunctionNameProvisionedConcurrencyQualifier: t.procedure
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
        Qualifier: v.pipe(
          v.string(),
          v.regex(/(|[a-zA-Z0-9$_-]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20190930FunctionsFunctionNameConcurrency: t.procedure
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
      }),
    )
    .output(GetFunctionConcurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20190930FunctionsFunctionNameProvisionedConcurrencyListALL: t.procedure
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
        List: v.literal('ALL'),
      }),
    )
    .output(ListProvisionedConcurrencyConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
