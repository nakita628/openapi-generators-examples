import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetInstanceProfileRouter = t.router({
  getActionGetInstanceProfile: t.procedure
    .input(
      v.object({
        InstanceProfileName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Action: v.literal('GetInstanceProfile'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetInstanceProfile: t.procedure
    .input(v.object({ Action: v.literal('GetInstanceProfile'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
