import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemovePermissionRouter = t.router({
  postActionRemovePermission: t.procedure
    .input(z.object({ Action: z.literal('RemovePermission'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
