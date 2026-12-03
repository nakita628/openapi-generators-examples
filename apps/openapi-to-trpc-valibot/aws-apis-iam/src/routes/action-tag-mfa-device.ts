import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagMFADeviceRouter = t.router({
  getActionTagMFADevice: t.procedure
    .input(
      v.object({
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        Tags: v.pipe(v.array(TagSchema), v.maxLength(50)),
        Action: v.literal('TagMFADevice'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagMFADevice: t.procedure
    .input(v.object({ Action: v.literal('TagMFADevice'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
