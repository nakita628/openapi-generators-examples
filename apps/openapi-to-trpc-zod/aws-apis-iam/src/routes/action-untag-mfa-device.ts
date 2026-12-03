import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagMFADeviceRouter = t.router({
  getActionUntagMFADevice: t.procedure
    .input(
      z.object({
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]+/)
          .min(9)
          .max(256),
        TagKeys: z.array(TagKeyTypeSchema).max(50),
        Action: z.literal('UntagMFADevice'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagMFADevice: t.procedure
    .input(z.object({ Action: z.literal('UntagMFADevice'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
