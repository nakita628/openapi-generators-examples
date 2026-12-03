import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagRoleRouter = t.router({
  getActionUntagRole: t.procedure
    .input(
      v.object({
        RoleName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        TagKeys: v.pipe(v.array(TagKeyTypeSchema), v.maxLength(50)),
        Action: v.literal('UntagRole'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagRole: t.procedure
    .input(v.object({ Action: v.literal('UntagRole'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
