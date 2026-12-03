import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMediaStorageConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const describeMediaStorageConfigurationRouter = t.router({
  postDescribeMediaStorageConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The name of the channel.' }),
          ),
          ChannelARN: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeMediaStorageConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
