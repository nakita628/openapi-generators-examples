import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InvokeAsyncResponseSchema } from '../components'

const t = initTRPC.create()

export const _20141113Router = t.router({
  post20141113FunctionsFunctionNameInvokeAsync: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(170),
        ),
        InvokeArgs: v.pipe(
          v.string(),
          v.description('The JSON that you want to provide to your Lambda function as input.'),
        ),
      }),
    )
    .output(InvokeAsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
