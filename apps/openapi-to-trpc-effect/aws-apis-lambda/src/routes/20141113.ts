import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvokeAsyncResponseSchema } from '../components'

const t = initTRPC.create()

export const _20141113Router = t.router({
  post20141113FunctionsFunctionNameInvokeAsync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionName: Schema.String.check(
            Schema.isPattern(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 170, {
              expected: 'a string of at most 170 characters',
            }),
          ),
          InvokeArgs: Schema.String.annotate({
            description: 'The JSON that you want to provide to your Lambda function as input.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvokeAsyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
