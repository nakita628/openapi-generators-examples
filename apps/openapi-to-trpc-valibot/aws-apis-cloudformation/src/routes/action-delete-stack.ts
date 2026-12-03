import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteStackRouter = t.router({
  getActionDeleteStack: t.procedure
    .input(
      v.object({
        StackName: v.string(),
        RetainResources: v.optional(v.array(LogicalResourceIdSchema)),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('DeleteStack'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteStack: t.procedure
    .input(v.object({ Action: v.literal('DeleteStack'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
