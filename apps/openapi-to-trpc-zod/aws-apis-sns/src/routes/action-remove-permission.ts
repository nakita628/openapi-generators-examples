import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemovePermissionRouter = t.router({
  getActionRemovePermission: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        Label: z.string(),
        Action: z.literal('RemovePermission'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemovePermission: t.procedure
    .input(z.object({ Action: z.literal('RemovePermission'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
