import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyLaunchTemplateRouter = t.router({
  getActionModifyLaunchTemplate: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        LaunchTemplateId: v.optional(v.string()),
        LaunchTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
            v.minCodePoints(3),
            v.maxCodePoints(128),
          ),
        ),
        SetDefaultVersion: v.optional(v.string()),
        Action: v.literal('ModifyLaunchTemplate'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLaunchTemplate: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyLaunchTemplate'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
