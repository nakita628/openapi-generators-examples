import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagMFADeviceRouter = t.router({
  getActionTagMFADevice: t.procedure
    .input(
      z.object({
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]+/)
          .min(9)
          .max(256),
        Tags: z.array(TagSchema).max(50),
        Action: z.literal('TagMFADevice'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagMFADevice: t.procedure
    .input(z.object({ Action: z.literal('TagMFADevice'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
