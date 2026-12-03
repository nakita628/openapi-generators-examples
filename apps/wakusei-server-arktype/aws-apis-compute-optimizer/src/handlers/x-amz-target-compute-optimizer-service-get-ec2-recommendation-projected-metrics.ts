import { os } from '@orpc/server'
import {
  GetEC2RecommendationProjectedMetricsRequestSchema,
  GetEC2RecommendationProjectedMetricsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
    description:
      '<p>Returns the projected utilization metrics of Amazon EC2 instance recommendations.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run this action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetEC2RecommendationProjectedMetricsRequestSchema)
  .output(GetEC2RecommendationProjectedMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
