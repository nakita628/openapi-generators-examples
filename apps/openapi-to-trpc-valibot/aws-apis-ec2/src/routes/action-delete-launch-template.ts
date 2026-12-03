import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLaunchTemplateRouter = t.router({
  getActionDeleteLaunchTemplate: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        LaunchTemplateId: v.optional(v.string()),
        LaunchTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
            v.minCodePoints(3),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('DeleteLaunchTemplate'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLaunchTemplate: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteLaunchTemplate'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
