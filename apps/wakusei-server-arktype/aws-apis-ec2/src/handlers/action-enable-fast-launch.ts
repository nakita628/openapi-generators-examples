import { os } from '@orpc/server'
import { type } from 'arktype'
import { IntegerSchema, LaunchTemplateIdSchema, StringSchema } from '../components'

export const getActionEnableFastLaunch = os
  .route({
    method: 'GET',
    path: '/#Action=EnableFastLaunch',
    description:
      '<p>When you enable faster launching for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ImageId: type('string'),
      'ResourceType?': type('string'),
      'SnapshotConfiguration?': type({
        'TargetResourceCount?': type(IntegerSchema).and(
          type('unknown').describe(
            'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
          ),
        ),
      }).describe(
        'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
      ),
      'LaunchTemplate?': type({
        'LaunchTemplateId?': type(LaunchTemplateIdSchema).and(
          type('unknown').describe(
            'The ID of the launch template to use for faster launching for a Windows AMI.',
          ),
        ),
        'LaunchTemplateName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the launch template to use for faster launching for a Windows AMI.',
          ),
        ),
        Version: type(StringSchema).and(
          type('unknown').describe(
            'The version of the launch template to use for faster launching for a Windows AMI.',
          ),
        ),
      }).describe(
        '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
      ),
      'MaxParallelLaunches?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'EnableFastLaunch'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableFastLaunch = os
  .route({
    method: 'POST',
    path: '/#Action=EnableFastLaunch',
    description:
      '<p>When you enable faster launching for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'EnableFastLaunch'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
