import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStopActivityStreamRouter = t.router({
  getActionStopActivityStream: t.procedure
    .input(
      z.object({
        ResourceArn: z.string(),
        ApplyImmediately: z.boolean().exactOptional(),
        Action: z.literal('StopActivityStream'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopActivityStream: t.procedure
    .input(z.object({ Action: z.literal('StopActivityStream'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
