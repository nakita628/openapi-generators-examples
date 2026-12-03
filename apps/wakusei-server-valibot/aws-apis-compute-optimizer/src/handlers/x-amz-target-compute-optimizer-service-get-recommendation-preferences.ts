import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
          ),
        ),
      ]),
      scope: v.optional(
        v.intersect([
          ScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetRecommendationPreferencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
