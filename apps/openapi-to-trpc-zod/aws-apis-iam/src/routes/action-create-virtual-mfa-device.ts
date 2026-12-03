import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVirtualMFADeviceRouter = t.router({
  getActionCreateVirtualMFADevice: t.procedure
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .min(1)
          .max(512)
          .exactOptional(),
        VirtualMFADeviceName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        Action: z.literal('CreateVirtualMFADevice'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVirtualMFADevice: t.procedure
    .input(
      z.object({ Action: z.literal('CreateVirtualMFADevice'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
