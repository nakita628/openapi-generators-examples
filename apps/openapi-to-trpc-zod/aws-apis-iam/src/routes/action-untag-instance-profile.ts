import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagInstanceProfileRouter = t.router({
  getActionUntagInstanceProfile: t.procedure
    .input(
      z.object({
        InstanceProfileName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        TagKeys: z.array(TagKeyTypeSchema).max(50),
        Action: z.literal('UntagInstanceProfile'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagInstanceProfile: t.procedure
    .input(
      z.object({ Action: z.literal('UntagInstanceProfile'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
