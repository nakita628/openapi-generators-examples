import { os } from '@orpc/server'
import { UpdateInstanceCustomHealthStatusRequestSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    description:
      '<p>Submits a request to change the health status of a custom health check to healthy or unhealthy.</p> <p>You can use <code>UpdateInstanceCustomHealthStatus</code> to change the status only for custom health checks, which you define using <code>HealthCheckCustomConfig</code> when you create a service. You can\'t use it to change the status for Route 53 health checks, which you define using <code>HealthCheckConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_HealthCheckCustomConfig.html">HealthCheckCustomConfig</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateInstanceCustomHealthStatusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
