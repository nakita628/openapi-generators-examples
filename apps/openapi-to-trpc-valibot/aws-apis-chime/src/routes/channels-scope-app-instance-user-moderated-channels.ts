import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListChannelsModeratedByAppInstanceUserResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsScopeAppInstanceUserModeratedChannelsRouter = t.router({
  getChannelsScopeAppInstanceUserModeratedChannels: t.procedure
    .input(
      v.object({
        'app-instance-user-arn': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
        ),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        scope: v.literal('app-instance-user-moderated-channels'),
      }),
    )
    .output(ListChannelsModeratedByAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
