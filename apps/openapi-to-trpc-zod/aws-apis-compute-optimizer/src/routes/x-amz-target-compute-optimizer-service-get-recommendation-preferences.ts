import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetRecommendationPreferencesResponseSchema,
  ResourceTypeSchema,
  ScopeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetRecommendationPreferencesRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetRecommendationPreferences: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
