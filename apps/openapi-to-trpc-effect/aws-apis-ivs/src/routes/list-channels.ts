import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListChannelsRouter = t.router({
  postListChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filterByName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Filters the channel list to match the specified name.' }),
          ),
          filterByRecordingConfigurationArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'Filters the channel list to match the specified recording-configuration ARN.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
