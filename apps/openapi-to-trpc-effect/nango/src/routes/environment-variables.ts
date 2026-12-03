import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const environmentVariablesRouter = t.router({
  getEnvironmentVariables: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the environment variable',
                jsonSchemaExamples: ['MY_SECRET_KEY'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The value of the environment variable',
                jsonSchemaExamples: ['SK_373892NSHFNCOWFO...'],
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
