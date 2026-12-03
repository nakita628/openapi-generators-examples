import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetRecommendationPreferencesResponseSchema,
  ResourceTypeSchema,
  ScopeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetRecommendationPreferencesRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetRecommendationPreferences: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
