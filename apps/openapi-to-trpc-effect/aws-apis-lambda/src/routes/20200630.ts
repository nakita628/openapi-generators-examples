import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetFunctionCodeSigningConfigResponseSchema,
  PutFunctionCodeSigningConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20200630Router = t.router({
  get20200630FunctionsFunctionNameCodeSigningConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionName: Schema.String.check(
            Schema.isPattern(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFunctionCodeSigningConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200630FunctionsFunctionNameCodeSigningConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionName: Schema.String.check(
            Schema.isPattern(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          CodeSigningConfigArn: Schema.String.check(
            Schema.isPattern(
              /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
            ),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({
            description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutFunctionCodeSigningConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200630FunctionsFunctionNameCodeSigningConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionName: Schema.String.check(
            Schema.isPattern(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
