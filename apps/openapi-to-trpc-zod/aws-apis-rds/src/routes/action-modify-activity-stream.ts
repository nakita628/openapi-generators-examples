import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyActivityStreamRouter = t.router({
  getActionModifyActivityStream: t.procedure
    .input(
      z.object({
        ResourceArn: z.string().exactOptional(),
        AuditPolicyState: z.enum(['locked', 'unlocked']).exactOptional(),
        Action: z.literal('ModifyActivityStream'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyActivityStream: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyActivityStream'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
