import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListChannelsModeratedByAppInstanceUserResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsScopeAppInstanceUserModeratedChannelsRouter = t.router({
  getChannelsScopeAppInstanceUserModeratedChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'app-instance-user-arn': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
              ),
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1600, {
                expected: 'a string of at most 1600 characters',
              }),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          scope: Schema.Literal('app-instance-user-moderated-channels'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelsModeratedByAppInstanceUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
