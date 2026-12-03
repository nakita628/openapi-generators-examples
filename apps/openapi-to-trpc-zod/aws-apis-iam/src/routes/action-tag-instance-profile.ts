import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagInstanceProfileRouter = t.router({
  getActionTagInstanceProfile: t.procedure
    .input(
      z.object({
        InstanceProfileName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Tags: z.array(TagSchema).max(50),
        Action: z.literal('TagInstanceProfile'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagInstanceProfile: t.procedure
    .input(z.object({ Action: z.literal('TagInstanceProfile'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
