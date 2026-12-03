import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCustomDBEngineVersionRouter = t.router({
  getActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      v.object({
        Engine: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]{1,35}$/),
          v.minCodePoints(1),
          v.maxCodePoints(35),
        ),
        EngineVersion: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9_.-]{1,60}$/),
          v.minCodePoints(1),
          v.maxCodePoints(60),
        ),
        Action: v.literal('DeleteCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
