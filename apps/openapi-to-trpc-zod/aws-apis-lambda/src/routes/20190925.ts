import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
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
                  .meta({
                    description: 'The destination configuration for successful invocations.',
                  }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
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
                  .meta({
                    description: 'The destination configuration for successful invocations.',
                  }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20190925FunctionsFunctionNameEventInvokeConfigList: t.procedure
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
        MaxItems: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListFunctionEventInvokeConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
