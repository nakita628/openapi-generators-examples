import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStreamSessionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListStreamSessionsRouter = t.router({
  postListStreamSessions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('Channel ARN used to filter the list.'),
        ),
      }),
    )
    .output(ListStreamSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
