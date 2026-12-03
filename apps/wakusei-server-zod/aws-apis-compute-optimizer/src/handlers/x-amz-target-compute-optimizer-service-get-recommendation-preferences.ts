import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetRecommendationPreferencesResponseSchema,
  ResourceTypeSchema,
  ScopeSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetRecommendationPreferences = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
    description:
      '<p>Returns existing recommendation preferences, such as enhanced infrastructure metrics.</p> <p>Use the <code>scope</code> parameter to specify which preferences to return. You can specify to return preferences for an organization, a specific account ID, or a specific EC2 instance or Auto Scaling group Amazon Resource Name (ARN).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceType: z.intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
          }),
      ),
      scope: z
        .intersection(
          ScopeSchema,
          z
            .any()
            .meta({
              description:
                '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetRecommendationPreferencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
