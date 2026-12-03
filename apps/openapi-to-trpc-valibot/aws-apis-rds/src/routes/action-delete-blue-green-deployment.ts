import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteBlueGreenDeploymentRouter = t.router({
  getActionDeleteBlueGreenDeployment: t.procedure
    .input(
      v.object({
        BlueGreenDeploymentIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        DeleteTarget: v.optional(v.boolean()),
        Action: v.literal('DeleteBlueGreenDeployment'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteBlueGreenDeployment: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteBlueGreenDeployment'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
