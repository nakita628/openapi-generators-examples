import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStreamSessionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListStreamSessionsRouter = t.router({
  postListStreamSessions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        channelArn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'Channel ARN used to filter the list.' }),
      }),
    )
    .output(ListStreamSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
