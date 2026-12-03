import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyLaunchTemplateRouter = t.router({
  getActionModifyLaunchTemplate: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        LaunchTemplateId: z.string().exactOptional(),
        LaunchTemplateName: z
          .string()
          .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .min(3)
          .max(128)
          .exactOptional(),
        SetDefaultVersion: z.string().exactOptional(),
        Action: z.literal('ModifyLaunchTemplate'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLaunchTemplate: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyLaunchTemplate'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
