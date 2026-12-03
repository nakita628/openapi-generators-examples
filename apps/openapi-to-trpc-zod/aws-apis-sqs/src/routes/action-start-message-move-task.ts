import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStartMessageMoveTaskRouter = t.router({
  getActionStartMessageMoveTask: t.procedure
    .input(
      z.object({
        SourceArn: z.string(),
        DestinationArn: z.string().exactOptional(),
        MaxNumberOfMessagesPerSecond: z.int().exactOptional(),
        Action: z.literal('StartMessageMoveTask'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMessageMoveTask: t.procedure
    .input(
      z.object({ Action: z.literal('StartMessageMoveTask'), Version: z.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
