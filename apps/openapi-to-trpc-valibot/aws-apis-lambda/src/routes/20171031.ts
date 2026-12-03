import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConcurrencySchema } from '../components'

const t = initTRPC.create()

export const _20171031Router = t.router({
  put20171031FunctionsFunctionNameConcurrency: t.procedure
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
        ReservedConcurrentExecutions: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of simultaneous executions to reserve for the function.'),
        ),
      }),
    )
    .output(ConcurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20171031FunctionsFunctionNameConcurrency: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
