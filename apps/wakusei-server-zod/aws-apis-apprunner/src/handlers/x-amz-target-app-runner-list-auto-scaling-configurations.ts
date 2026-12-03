import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutoScalingConfigurationNameSchema,
  BooleanSchema,
  ListAutoScalingConfigurationsResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerListAutoScalingConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
    description:
      '<p>Returns a list of active App Runner automatic scaling configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name.</p> <p>To retrieve a full description of a particular configuration revision, call and provide one of the ARNs returned by <code>ListAutoScalingConfigurations</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AutoScalingConfigurationName: z
        .intersection(
          AutoScalingConfigurationNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
            }),
        )
        .exactOptional(),
      LatestOnly: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAutoScalingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
