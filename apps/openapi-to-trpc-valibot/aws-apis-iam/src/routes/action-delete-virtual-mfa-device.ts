import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVirtualMFADeviceRouter = t.router({
  getActionDeleteVirtualMFADevice: t.procedure
    .input(
      v.object({
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        Action: v.literal('DeleteVirtualMFADevice'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVirtualMFADevice: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteVirtualMFADevice'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
