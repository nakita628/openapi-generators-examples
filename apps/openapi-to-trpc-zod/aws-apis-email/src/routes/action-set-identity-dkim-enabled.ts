import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetIdentityDkimEnabledRouter = t.router({
  getActionSetIdentityDkimEnabled: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        DkimEnabled: z.boolean(),
        Action: z.literal('SetIdentityDkimEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityDkimEnabled: t.procedure
    .input(
      z.object({ Action: z.literal('SetIdentityDkimEnabled'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
