import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteLaunchTemplateVersionsRouter = t.router({
  getActionDeleteLaunchTemplateVersions: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        LaunchTemplateId: z.string().exactOptional(),
        LaunchTemplateName: z
          .string()
          .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .min(3)
          .max(128)
          .exactOptional(),
        LaunchTemplateVersion: z.array(z.intersection(StringSchema, z.any())),
        Action: z.literal('DeleteLaunchTemplateVersions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLaunchTemplateVersions: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteLaunchTemplateVersions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
