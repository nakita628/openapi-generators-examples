import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyCustomDBEngineVersionRouter = t.router({
  getActionModifyCustomDBEngineVersion: t.procedure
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
        Description: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        Status: v.optional(v.picklist(['available', 'inactive', 'inactive-except-restore'])),
        Action: v.literal('ModifyCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCustomDBEngineVersion: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
