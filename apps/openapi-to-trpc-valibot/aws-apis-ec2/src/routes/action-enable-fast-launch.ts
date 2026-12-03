import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IntegerSchema, LaunchTemplateIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableFastLaunchRouter = t.router({
  getActionEnableFastLaunch: t.procedure
    .input(
      v.object({
        ImageId: v.string(),
        ResourceType: v.optional(v.string()),
        SnapshotConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TargetResourceCount: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
            ),
          ),
        ),
        LaunchTemplate: v.optional(
          v.pipe(
            v.object({
              LaunchTemplateId: v.optional(
                v.intersect([
                  LaunchTemplateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the launch template to use for faster launching for a Windows AMI.',
                    ),
                  ),
                ]),
              ),
              LaunchTemplateName: v.optional(
                v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the launch template to use for faster launching for a Windows AMI.',
                    ),
                  ),
                ]),
              ),
              Version: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the launch template to use for faster launching for a Windows AMI.',
                  ),
                ),
              ]),
            }),
            v.description(
              '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
            ),
          ),
        ),
        MaxParallelLaunches: v.optional(v.pipe(v.number(), v.integer())),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('EnableFastLaunch'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableFastLaunch: t.procedure
    .input(v.object({ Action: v.literal('EnableFastLaunch'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
