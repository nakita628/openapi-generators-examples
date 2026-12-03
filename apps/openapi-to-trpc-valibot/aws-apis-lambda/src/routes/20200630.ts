import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetFunctionCodeSigningConfigResponseSchema,
  PutFunctionCodeSigningConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20200630Router = t.router({
  get20200630FunctionsFunctionNameCodeSigningConfig: t.procedure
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
    .output(GetFunctionCodeSigningConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200630FunctionsFunctionNameCodeSigningConfig: t.procedure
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
        CodeSigningConfigArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
            ),
            v.maxCodePoints(200),
          ),
          v.description('The The Amazon Resource Name (ARN) of the code signing configuration.'),
        ),
      }),
    )
    .output(PutFunctionCodeSigningConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200630FunctionsFunctionNameCodeSigningConfig: t.procedure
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
