import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagMFADeviceRouter = t.router({
  getActionUntagMFADevice: t.procedure
    .input(
      v.object({
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        TagKeys: v.pipe(v.array(TagKeyTypeSchema), v.maxLength(50)),
        Action: v.literal('UntagMFADevice'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagMFADevice: t.procedure
    .input(v.object({ Action: v.literal('UntagMFADevice'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
