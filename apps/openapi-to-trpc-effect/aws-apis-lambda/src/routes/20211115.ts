import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvokeWithResponseStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const _20211115Router = t.router({
  post20211115FunctionsFunctionNameResponseStreamingInvocations: t.procedure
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
          Qualifier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(|[a-zA-Z0-9$_-]+)/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          Payload: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvokeWithResponseStreamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
