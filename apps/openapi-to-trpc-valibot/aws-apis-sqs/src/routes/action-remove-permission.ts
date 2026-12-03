import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRemovePermissionRouter = t.router({
  postActionRemovePermission: t.procedure
    .input(v.object({ Action: v.literal('RemovePermission'), Version: v.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
