import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsAppInstanceArnRouter = t.router({
  getChannelsAppInstanceArn: t.procedure
    .input(
      v.object({
        'app-instance-arn': v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        privacy: v.optional(v.picklist(['PUBLIC', 'PRIVATE'])),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        'next-token': v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
