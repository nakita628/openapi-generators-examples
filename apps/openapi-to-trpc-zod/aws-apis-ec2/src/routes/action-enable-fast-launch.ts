import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntegerSchema, LaunchTemplateIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableFastLaunchRouter = t.router({
  getActionEnableFastLaunch: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        ResourceType: z.string().exactOptional(),
        SnapshotConfiguration: z
          .object({
            TargetResourceCount: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
          })
          .exactOptional(),
        LaunchTemplate: z
          .object({
            LaunchTemplateId: z
              .intersection(
                LaunchTemplateIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ID of the launch template to use for faster launching for a Windows AMI.',
                  }),
              )
              .exactOptional(),
            LaunchTemplateName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the launch template to use for faster launching for a Windows AMI.',
                  }),
              )
              .exactOptional(),
            Version: z.intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The version of the launch template to use for faster launching for a Windows AMI.',
                }),
            ),
          })
          .meta({
            description:
              '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
          })
          .exactOptional(),
        MaxParallelLaunches: z.int().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('EnableFastLaunch'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableFastLaunch: t.procedure
    .input(z.object({ Action: z.literal('EnableFastLaunch'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
