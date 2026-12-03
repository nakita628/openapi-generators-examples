import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyIdentityIdFormatRouter = t.router({
  getActionModifyIdentityIdFormat: t.procedure
    .input(
      z.object({
        PrincipalArn: z.string(),
        Resource: z.string(),
        UseLongIds: z.boolean(),
        Action: z.literal('ModifyIdentityIdFormat'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIdentityIdFormat: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyIdentityIdFormat'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
