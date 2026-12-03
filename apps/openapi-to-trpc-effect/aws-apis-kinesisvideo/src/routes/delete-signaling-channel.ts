import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSignalingChannelOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteSignalingChannelRouter = t.router({
  postDeleteSignalingChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelARN: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
          }),
          CurrentVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSignalingChannelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
