import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRecordingConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const GetRecordingConfigurationRouter = t.router({
  postGetRecordingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'ARN of the recording configuration to be retrieved.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRecordingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
