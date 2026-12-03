import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRemovePermissionRouter = t.router({
  getActionRemovePermission: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        Label: v.string(),
        Action: v.literal('RemovePermission'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemovePermission: t.procedure
    .input(v.object({ Action: v.literal('RemovePermission'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
