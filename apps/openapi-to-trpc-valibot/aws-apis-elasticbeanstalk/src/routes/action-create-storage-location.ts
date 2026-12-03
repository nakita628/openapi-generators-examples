import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateStorageLocationRouter = t.router({
  getActionCreateStorageLocation: t.procedure
    .input(
      v.object({ Action: v.literal('CreateStorageLocation'), Version: v.literal('2010-12-01') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateStorageLocation: t.procedure
    .input(
      v.object({ Action: v.literal('CreateStorageLocation'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
