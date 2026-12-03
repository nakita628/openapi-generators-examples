import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAddPermissionRouter = t.router({
  postActionAddPermission: t.procedure
    .input(z.object({ Action: z.literal('AddPermission'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
