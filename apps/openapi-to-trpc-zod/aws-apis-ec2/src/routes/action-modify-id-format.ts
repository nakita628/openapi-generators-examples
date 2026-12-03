import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyIdFormatRouter = t.router({
  getActionModifyIdFormat: t.procedure
    .input(
      z.object({
        Resource: z.string(),
        UseLongIds: z.boolean(),
        Action: z.literal('ModifyIdFormat'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIdFormat: t.procedure
    .input(z.object({ Action: z.literal('ModifyIdFormat'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
