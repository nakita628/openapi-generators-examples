import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagRoleRouter = t.router({
  getActionUntagRole: t.procedure
    .input(
      z.object({
        RoleName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        TagKeys: z.array(TagKeyTypeSchema).max(50),
        Action: z.literal('UntagRole'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagRole: t.procedure
    .input(z.object({ Action: z.literal('UntagRole'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
