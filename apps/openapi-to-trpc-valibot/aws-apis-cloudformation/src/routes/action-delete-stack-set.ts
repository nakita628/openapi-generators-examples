import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteStackSetRouter = t.router({
  getActionDeleteStackSet: t.procedure
    .input(
      v.object({
        StackSetName: v.string(),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DeleteStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteStackSet: t.procedure
    .input(v.object({ Action: v.literal('DeleteStackSet'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
