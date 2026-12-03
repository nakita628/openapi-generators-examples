import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVirtualMFADeviceRouter = t.router({
  getActionDeleteVirtualMFADevice: t.procedure
    .input(
      z.object({
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]+/)
          .min(9)
          .max(256),
        Action: z.literal('DeleteVirtualMFADevice'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVirtualMFADevice: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteVirtualMFADevice'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
