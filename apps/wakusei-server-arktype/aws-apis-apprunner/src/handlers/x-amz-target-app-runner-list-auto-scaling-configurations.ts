import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'AutoScalingConfigurationName?': type(AutoScalingConfigurationNameSchema).and(
        type('unknown').describe(
          'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        ),
      ),
      'LatestOnly?': type(BooleanSchema).and(
        type('unknown').describe(
          '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        ),
      ),
    }),
  )
  .output(ListAutoScalingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
