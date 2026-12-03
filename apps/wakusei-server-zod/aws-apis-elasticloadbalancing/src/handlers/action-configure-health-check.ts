import { os } from '@orpc/server'
import * as z from 'zod'
import {
  HealthCheckIntervalSchema,
  HealthCheckTargetSchema,
  HealthCheckTimeoutSchema,
  HealthyThresholdSchema,
  UnhealthyThresholdSchema,
} from '../components'

export const getActionConfigureHealthCheck = os
  .route({
    method: 'GET',
    path: '/#Action=ConfigureHealthCheck',
    description:
      '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      HealthCheck: z
        .object({
          Target: z.intersection(
            HealthCheckTargetSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
              }),
          ),
          Interval: z.intersection(
            HealthCheckIntervalSchema,
            z
              .any()
              .meta({
                description:
                  'The approximate interval, in seconds, between health checks of an individual instance.',
              }),
          ),
          Timeout: z.intersection(
            HealthCheckTimeoutSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
              }),
          ),
          UnhealthyThreshold: z.intersection(
            UnhealthyThresholdSchema,
            z
              .any()
              .meta({
                description:
                  'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
              }),
          ),
          HealthyThreshold: z.intersection(
            HealthyThresholdSchema,
            z
              .any()
              .meta({
                description:
                  'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
              }),
          ),
        })
        .meta({ description: 'Information about a health check.' }),
      Action: z.literal('ConfigureHealthCheck'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionConfigureHealthCheck = os
  .route({
    method: 'POST',
    path: '/#Action=ConfigureHealthCheck',
    description:
      '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ConfigureHealthCheck'), Version: z.literal('2012-06-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
