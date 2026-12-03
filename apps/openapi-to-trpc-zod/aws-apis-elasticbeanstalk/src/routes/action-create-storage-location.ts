import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateStorageLocationRouter = t.router({
  getActionCreateStorageLocation: t.procedure
    .input(
      z.object({ Action: z.literal('CreateStorageLocation'), Version: z.literal('2010-12-01') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateStorageLocation: t.procedure
    .input(
      z.object({ Action: z.literal('CreateStorageLocation'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
