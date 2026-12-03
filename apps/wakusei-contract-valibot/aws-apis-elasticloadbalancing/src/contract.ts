import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessLogSchema,
  AccessPointNameSchema,
  AccessPointPortSchema,
  AdditionalAttributesSchema,
  AvailabilityZoneSchema,
  ConnectionDrainingSchema,
  ConnectionSettingsSchema,
  CrossZoneLoadBalancingSchema,
  HealthCheckIntervalSchema,
  HealthCheckTargetSchema,
  HealthCheckTimeoutSchema,
  HealthyThresholdSchema,
  InstanceSchema,
  ListenerSchema,
  PolicyAttributeSchema,
  PolicyNameSchema,
  PolicyTypeNameSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagKeyOnlySchema,
  TagSchema,
  UnhealthyThresholdSchema,
} from './components'

export const contract = {
  getActionAddTags: oc
    .route({
      method: 'GET',
      path: '/#Action=AddTags',
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AccessPointNameSchema),
        ),
        Tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
          v.minLength(1),
        ),
        Action: v.literal('AddTags'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionAddTags: oc
    .route({
      method: 'POST',
      path: '/#Action=AddTags',
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('AddTags'), Version: v.literal('2012-06-01') })),
  getActionApplySecurityGroupsToLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=ApplySecurityGroupsToLoadBalancer',
      description:
        '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        SecurityGroups: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SecurityGroupIdSchema),
        ),
        Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionApplySecurityGroupsToLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=ApplySecurityGroupsToLoadBalancer',
      description:
        '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionAttachLoadBalancerToSubnets: oc
    .route({
      method: 'GET',
      path: '/#Action=AttachLoadBalancerToSubnets',
      description:
        '<p>Adds one or more subnets to the set of configured subnets for the specified load balancer.</p> <p>The load balancer evenly distributes requests across all registered subnets. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-manage-subnets.html">Add or Remove Subnets for Your Load Balancer in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Subnets: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubnetIdSchema),
        ),
        Action: v.literal('AttachLoadBalancerToSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionAttachLoadBalancerToSubnets: oc
    .route({
      method: 'POST',
      path: '/#Action=AttachLoadBalancerToSubnets',
      description:
        '<p>Adds one or more subnets to the set of configured subnets for the specified load balancer.</p> <p>The load balancer evenly distributes requests across all registered subnets. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-manage-subnets.html">Add or Remove Subnets for Your Load Balancer in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('AttachLoadBalancerToSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionConfigureHealthCheck: oc
    .route({
      method: 'GET',
      path: '/#Action=ConfigureHealthCheck',
      description:
        '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        HealthCheck: v.pipe(
          v.object({
            Target: v.intersect([
              HealthCheckTargetSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
                ),
              ),
            ]),
            Interval: v.intersect([
              HealthCheckIntervalSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The approximate interval, in seconds, between health checks of an individual instance.',
                ),
              ),
            ]),
            Timeout: v.intersect([
              HealthCheckTimeoutSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
                ),
              ),
            ]),
            UnhealthyThreshold: v.intersect([
              UnhealthyThresholdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
                ),
              ),
            ]),
            HealthyThreshold: v.intersect([
              HealthyThresholdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
                ),
              ),
            ]),
          }),
          v.description('Information about a health check.'),
        ),
        Action: v.literal('ConfigureHealthCheck'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionConfigureHealthCheck: oc
    .route({
      method: 'POST',
      path: '/#Action=ConfigureHealthCheck',
      description:
        '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ConfigureHealthCheck'), Version: v.literal('2012-06-01') }),
    ),
  getActionCreateAppCookieStickinessPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateAppCookieStickinessPolicy',
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>This policy is similar to the policy created by <a>CreateLBCookieStickinessPolicy</a>, except that the lifetime of the special Elastic Load Balancing cookie, <code>AWSELB</code>, follows the lifetime of the application-generated cookie specified in the policy configuration. The load balancer only inserts a new stickiness cookie when the application response includes a new application cookie.</p> <p>If the application cookie is explicitly removed or expires, the session stops being sticky until a new application cookie is issued.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        CookieName: v.string(),
        Action: v.literal('CreateAppCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionCreateAppCookieStickinessPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateAppCookieStickinessPolicy',
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>This policy is similar to the policy created by <a>CreateLBCookieStickinessPolicy</a>, except that the lifetime of the special Elastic Load Balancing cookie, <code>AWSELB</code>, follows the lifetime of the application-generated cookie specified in the policy configuration. The load balancer only inserts a new stickiness cookie when the application response includes a new application cookie.</p> <p>If the application cookie is explicitly removed or expires, the session stops being sticky until a new application cookie is issued.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateAppCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionCreateLBCookieStickinessPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateLBCookieStickinessPolicy',
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>When a load balancer implements this policy, the load balancer uses a special cookie to track the instance for each request. When the load balancer receives a request, it first checks to see if this cookie is present in the request. If so, the load balancer sends the request to the application server specified in the cookie. If not, the load balancer sends the request to a server that is chosen based on the existing load-balancing algorithm.</p> <p>A cookie is inserted into the response for binding subsequent requests from the same user to that server. The validity of the cookie is based on the cookie expiration time, which is specified in the policy configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        CookieExpirationPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('CreateLBCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionCreateLBCookieStickinessPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateLBCookieStickinessPolicy',
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>When a load balancer implements this policy, the load balancer uses a special cookie to track the instance for each request. When the load balancer receives a request, it first checks to see if this cookie is present in the request. If so, the load balancer sends the request to the application server specified in the cookie. If not, the load balancer sends the request to a server that is chosen based on the existing load-balancing algorithm.</p> <p>A cookie is inserted into the response for binding subsequent requests from the same user to that server. The validity of the cookie is based on the cookie expiration time, which is specified in the policy configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateLBCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionCreateLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateLoadBalancer',
      description:
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Listeners: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ListenerSchema),
        ),
        AvailabilityZones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AvailabilityZoneSchema),
          ),
        ),
        Subnets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetIdSchema),
          ),
        ),
        SecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGroupIdSchema),
          ),
        ),
        Scheme: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        Action: v.literal('CreateLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionCreateLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateLoadBalancer',
      description:
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2012-06-01') })),
  getActionCreateLoadBalancerListeners: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateLoadBalancerListeners',
      description:
        '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Listeners: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ListenerSchema),
        ),
        Action: v.literal('CreateLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionCreateLoadBalancerListeners: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateLoadBalancerListeners',
      description:
        '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionCreateLoadBalancerPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateLoadBalancerPolicy',
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        PolicyTypeName: v.string(),
        PolicyAttributes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyAttributeSchema),
          ),
        ),
        Action: v.literal('CreateLoadBalancerPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionCreateLoadBalancerPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateLoadBalancerPolicy',
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
    ),
  getActionDeleteLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteLoadBalancer',
      description:
        '<p>Deletes the specified load balancer.</p> <p>If you are attempting to recreate a load balancer, you must reconfigure all settings. The DNS name associated with a deleted load balancer are no longer usable. The name and associated DNS record of the deleted load balancer no longer exist and traffic sent to any of its IP addresses is no longer delivered to your instances.</p> <p>If the load balancer does not exist or has already been deleted, the call to <code>DeleteLoadBalancer</code> still succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Action: v.literal('DeleteLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDeleteLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteLoadBalancer',
      description:
        '<p>Deletes the specified load balancer.</p> <p>If you are attempting to recreate a load balancer, you must reconfigure all settings. The DNS name associated with a deleted load balancer are no longer usable. The name and associated DNS record of the deleted load balancer no longer exist and traffic sent to any of its IP addresses is no longer delivered to your instances.</p> <p>If the load balancer does not exist or has already been deleted, the call to <code>DeleteLoadBalancer</code> still succeeds.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteLoadBalancer'), Version: v.literal('2012-06-01') })),
  getActionDeleteLoadBalancerListeners: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteLoadBalancerListeners',
      description: 'Deletes the specified listeners from the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerPorts: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AccessPointPortSchema),
        ),
        Action: v.literal('DeleteLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDeleteLoadBalancerListeners: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteLoadBalancerListeners',
      description: 'Deletes the specified listeners from the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDeleteLoadBalancerPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteLoadBalancerPolicy',
      description:
        'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        Action: v.literal('DeleteLoadBalancerPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDeleteLoadBalancerPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteLoadBalancerPolicy',
      description:
        'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
    ),
  getActionDeregisterInstancesFromLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=DeregisterInstancesFromLoadBalancer',
      description:
        '<p>Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer.</p> <p>You can use <a>DescribeLoadBalancers</a> to verify that the instance is deregistered from the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Instances: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InstanceSchema),
        ),
        Action: v.literal('DeregisterInstancesFromLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDeregisterInstancesFromLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=DeregisterInstancesFromLoadBalancer',
      description:
        '<p>Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer.</p> <p>You can use <a>DescribeLoadBalancers</a> to verify that the instance is deregistered from the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeregisterInstancesFromLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDescribeAccountLimits: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Marker: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(400),
          ),
        ),
        Action: v.literal('DescribeAccountLimits'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeAccountLimits: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeAccountLimits'), Version: v.literal('2012-06-01') }),
    ),
  getActionDescribeInstanceHealth: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeInstanceHealth',
      description:
        'Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Instances: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(InstanceSchema),
          ),
        ),
        Action: v.literal('DescribeInstanceHealth'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeInstanceHealth: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeInstanceHealth',
      description:
        'Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeInstanceHealth'), Version: v.literal('2012-06-01') }),
    ),
  getActionDescribeLoadBalancerAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancerAttributes',
      description: 'Describes the attributes for the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Action: v.literal('DescribeLoadBalancerAttributes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeLoadBalancerAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoadBalancerAttributes',
      description: 'Describes the attributes for the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeLoadBalancerAttributes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDescribeLoadBalancerPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancerPolicies',
      description:
        "<p>Describes the specified policies.</p> <p>If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the <code>ELBSample-</code> prefix.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.optional(v.string()),
        PolicyNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyNameSchema),
          ),
        ),
        Action: v.literal('DescribeLoadBalancerPolicies'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeLoadBalancerPolicies: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoadBalancerPolicies',
      description:
        "<p>Describes the specified policies.</p> <p>If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the <code>ELBSample-</code> prefix.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeLoadBalancerPolicies'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDescribeLoadBalancerPolicyTypes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancerPolicyTypes',
      description:
        '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PolicyTypeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyTypeNameSchema),
          ),
        ),
        Action: v.literal('DescribeLoadBalancerPolicyTypes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeLoadBalancerPolicyTypes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoadBalancerPolicyTypes',
      description:
        '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeLoadBalancerPolicyTypes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDescribeLoadBalancers: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancers',
      description:
        'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AccessPointNameSchema),
          ),
        ),
        Marker: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(400),
          ),
        ),
        Action: v.literal('DescribeLoadBalancers'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeLoadBalancers: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoadBalancers',
      description:
        'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeLoadBalancers'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDescribeTags: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTags',
      description: 'Describes the tags associated with the specified load balancers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AccessPointNameSchema),
          v.minLength(1),
          v.maxLength(20),
        ),
        Action: v.literal('DescribeTags'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDescribeTags: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTags',
      description: 'Describes the tags associated with the specified load balancers.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2012-06-01') })),
  getActionDetachLoadBalancerFromSubnets: oc
    .route({
      method: 'GET',
      path: '/#Action=DetachLoadBalancerFromSubnets',
      description:
        '<p>Removes the specified subnets from the set of configured subnets for the load balancer.</p> <p>After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the <code>OutOfService</code> state. Then, the load balancer balances the traffic among the remaining routable subnets.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Subnets: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubnetIdSchema),
        ),
        Action: v.literal('DetachLoadBalancerFromSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDetachLoadBalancerFromSubnets: oc
    .route({
      method: 'POST',
      path: '/#Action=DetachLoadBalancerFromSubnets',
      description:
        '<p>Removes the specified subnets from the set of configured subnets for the load balancer.</p> <p>After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the <code>OutOfService</code> state. Then, the load balancer balances the traffic among the remaining routable subnets.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DetachLoadBalancerFromSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionDisableAvailabilityZonesForLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=DisableAvailabilityZonesForLoadBalancer',
      description:
        '<p>Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>DetachLoadBalancerFromSubnets</a>.</p> <p>There must be at least one Availability Zone registered with a load balancer at all times. After an Availability Zone is removed, all instances registered with the load balancer that are in the removed Availability Zone go into the <code>OutOfService</code> state. Then, the load balancer attempts to equally balance the traffic among its remaining Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        AvailabilityZones: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AvailabilityZoneSchema),
        ),
        Action: v.literal('DisableAvailabilityZonesForLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionDisableAvailabilityZonesForLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=DisableAvailabilityZonesForLoadBalancer',
      description:
        '<p>Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>DetachLoadBalancerFromSubnets</a>.</p> <p>There must be at least one Availability Zone registered with a load balancer at all times. After an Availability Zone is removed, all instances registered with the load balancer that are in the removed Availability Zone go into the <code>OutOfService</code> state. Then, the load balancer attempts to equally balance the traffic among its remaining Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DisableAvailabilityZonesForLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionEnableAvailabilityZonesForLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=EnableAvailabilityZonesForLoadBalancer',
      description:
        '<p>Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>AttachLoadBalancerToSubnets</a>.</p> <p>The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        AvailabilityZones: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AvailabilityZoneSchema),
        ),
        Action: v.literal('EnableAvailabilityZonesForLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionEnableAvailabilityZonesForLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=EnableAvailabilityZonesForLoadBalancer',
      description:
        '<p>Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>AttachLoadBalancerToSubnets</a>.</p> <p>The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('EnableAvailabilityZonesForLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionModifyLoadBalancerAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyLoadBalancerAttributes',
      description:
        '<p>Modifies the attributes of the specified load balancer.</p> <p>You can modify the load balancer attributes, such as <code>AccessLogs</code>, <code>ConnectionDraining</code>, and <code>CrossZoneLoadBalancing</code> by either enabling or disabling them. Or, you can modify the load balancer attribute <code>ConnectionSettings</code> by specifying an idle connection timeout value for your load balancer.</p> <p>For more information, see the following in the <i>Classic Load Balancers Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Cross-Zone Load Balancing</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Connection Draining</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/access-log-collection.html">Access Logs</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Idle Connection Timeout</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerAttributes: v.pipe(
          v.partial(
            v.object({
              CrossZoneLoadBalancing: v.intersect([
                CrossZoneLoadBalancingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              AccessLog: v.intersect([
                AccessLogSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              ConnectionDraining: v.intersect([
                ConnectionDrainingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              ConnectionSettings: v.intersect([
                ConnectionSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              AdditionalAttributes: v.intersect([
                AdditionalAttributesSchema,
                v.pipe(v.any(), v.description('Any additional attributes.')),
              ]),
            }),
          ),
          v.description('The attributes for a load balancer.'),
        ),
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionModifyLoadBalancerAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyLoadBalancerAttributes',
      description:
        '<p>Modifies the attributes of the specified load balancer.</p> <p>You can modify the load balancer attributes, such as <code>AccessLogs</code>, <code>ConnectionDraining</code>, and <code>CrossZoneLoadBalancing</code> by either enabling or disabling them. Or, you can modify the load balancer attribute <code>ConnectionSettings</code> by specifying an idle connection timeout value for your load balancer.</p> <p>For more information, see the following in the <i>Classic Load Balancers Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Cross-Zone Load Balancing</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Connection Draining</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/access-log-collection.html">Access Logs</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Idle Connection Timeout</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionRegisterInstancesWithLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterInstancesWithLoadBalancer',
      description:
        '<p>Adds the specified instances to the specified load balancer.</p> <p>The instance must be a running instance in the same network as the load balancer (EC2-Classic or the same VPC). If you have EC2-Classic instances and a load balancer in a VPC with ClassicLink enabled, you can link the EC2-Classic instances to that VPC and then register the linked EC2-Classic instances with the load balancer in the VPC.</p> <p>Note that <code>RegisterInstanceWithLoadBalancer</code> completes when the request has been registered. Instance registration takes a little time to complete. To check the state of the registered instances, use <a>DescribeLoadBalancers</a> or <a>DescribeInstanceHealth</a>.</p> <p>After the instance is registered, it starts receiving traffic and requests from the load balancer. Any instance that is not in one of the Availability Zones registered for the load balancer is moved to the <code>OutOfService</code> state. If an Availability Zone is added to the load balancer later, any instances registered with the load balancer move to the <code>InService</code> state.</p> <p>To deregister instances from a load balancer, use <a>DeregisterInstancesFromLoadBalancer</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Instances: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InstanceSchema),
        ),
        Action: v.literal('RegisterInstancesWithLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionRegisterInstancesWithLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=RegisterInstancesWithLoadBalancer',
      description:
        '<p>Adds the specified instances to the specified load balancer.</p> <p>The instance must be a running instance in the same network as the load balancer (EC2-Classic or the same VPC). If you have EC2-Classic instances and a load balancer in a VPC with ClassicLink enabled, you can link the EC2-Classic instances to that VPC and then register the linked EC2-Classic instances with the load balancer in the VPC.</p> <p>Note that <code>RegisterInstanceWithLoadBalancer</code> completes when the request has been registered. Instance registration takes a little time to complete. To check the state of the registered instances, use <a>DescribeLoadBalancers</a> or <a>DescribeInstanceHealth</a>.</p> <p>After the instance is registered, it starts receiving traffic and requests from the load balancer. Any instance that is not in one of the Availability Zones registered for the load balancer is moved to the <code>OutOfService</code> state. If an Availability Zone is added to the load balancer later, any instances registered with the load balancer move to the <code>InService</code> state.</p> <p>To deregister instances from a load balancer, use <a>DeregisterInstancesFromLoadBalancer</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('RegisterInstancesWithLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionRemoveTags: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTags',
      description: 'Removes one or more tags from the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AccessPointNameSchema),
        ),
        Tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeyOnlySchema),
          v.minLength(1),
        ),
        Action: v.literal('RemoveTags'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionRemoveTags: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveTags',
      description: 'Removes one or more tags from the specified load balancer.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2012-06-01') })),
  getActionSetLoadBalancerListenerSSLCertificate: oc
    .route({
      method: 'GET',
      path: '/#Action=SetLoadBalancerListenerSSLCertificate',
      description:
        '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerPort: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        SSLCertificateId: v.string(),
        Action: v.literal('SetLoadBalancerListenerSSLCertificate'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionSetLoadBalancerListenerSSLCertificate: oc
    .route({
      method: 'POST',
      path: '/#Action=SetLoadBalancerListenerSSLCertificate',
      description:
        '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetLoadBalancerListenerSSLCertificate'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionSetLoadBalancerPoliciesForBackendServer: oc
    .route({
      method: 'GET',
      path: '/#Action=SetLoadBalancerPoliciesForBackendServer',
      description:
        '<p>Replaces the set of policies associated with the specified port on which the EC2 instance is listening with a new set of policies. At this time, only the back-end server authentication policy type can be applied to the instance ports; this policy type is composed of multiple public key policies.</p> <p>Each time you use <code>SetLoadBalancerPoliciesForBackendServer</code> to enable the policies, use the <code>PolicyNames</code> parameter to list the policies that you want to enable.</p> <p>You can use <a>DescribeLoadBalancers</a> or <a>DescribeLoadBalancerPolicies</a> to verify that the policy is associated with the EC2 instance.</p> <p>For more information about enabling back-end instance authentication, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-create-https-ssl-load-balancer.html#configure_backendauth_clt">Configure Back-end Instance Authentication</a> in the <i>Classic Load Balancers Guide</i>. For more information about Proxy Protocol, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-proxy-protocol.html">Configure Proxy Protocol Support</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        InstancePort: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        PolicyNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PolicyNameSchema),
        ),
        Action: v.literal('SetLoadBalancerPoliciesForBackendServer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionSetLoadBalancerPoliciesForBackendServer: oc
    .route({
      method: 'POST',
      path: '/#Action=SetLoadBalancerPoliciesForBackendServer',
      description:
        '<p>Replaces the set of policies associated with the specified port on which the EC2 instance is listening with a new set of policies. At this time, only the back-end server authentication policy type can be applied to the instance ports; this policy type is composed of multiple public key policies.</p> <p>Each time you use <code>SetLoadBalancerPoliciesForBackendServer</code> to enable the policies, use the <code>PolicyNames</code> parameter to list the policies that you want to enable.</p> <p>You can use <a>DescribeLoadBalancers</a> or <a>DescribeLoadBalancerPolicies</a> to verify that the policy is associated with the EC2 instance.</p> <p>For more information about enabling back-end instance authentication, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-create-https-ssl-load-balancer.html#configure_backendauth_clt">Configure Back-end Instance Authentication</a> in the <i>Classic Load Balancers Guide</i>. For more information about Proxy Protocol, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-proxy-protocol.html">Configure Proxy Protocol Support</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetLoadBalancerPoliciesForBackendServer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  getActionSetLoadBalancerPoliciesOfListener: oc
    .route({
      method: 'GET',
      path: '/#Action=SetLoadBalancerPoliciesOfListener',
      description:
        '<p>Replaces the current set of policies for the specified load balancer port with the specified set of policies.</p> <p>To enable back-end server authentication, use <a>SetLoadBalancerPoliciesForBackendServer</a>.</p> <p>For more information about setting policies, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/ssl-config-update.html">Update the SSL Negotiation Configuration</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a>, and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerPort: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        PolicyNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PolicyNameSchema),
        ),
        Action: v.literal('SetLoadBalancerPoliciesOfListener'),
        Version: v.literal('2012-06-01'),
      }),
    ),
  postActionSetLoadBalancerPoliciesOfListener: oc
    .route({
      method: 'POST',
      path: '/#Action=SetLoadBalancerPoliciesOfListener',
      description:
        '<p>Replaces the current set of policies for the specified load balancer port with the specified set of policies.</p> <p>To enable back-end server authentication, use <a>SetLoadBalancerPoliciesForBackendServer</a>.</p> <p>For more information about setting policies, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/ssl-config-update.html">Update the SSL Negotiation Configuration</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a>, and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetLoadBalancerPoliciesOfListener'),
        Version: v.literal('2012-06-01'),
      }),
    ),
}
