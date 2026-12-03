import * as v from 'valibot'

export const AddTagsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of AddTags.'),
)

export type AddTagsOutputSchema = v.InferOutput<typeof AddTagsOutputSchema>

export const AccessPointNameSchema = v.string()

export type AccessPointNameSchema = v.InferOutput<typeof AccessPointNameSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.optional(
      v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    ),
  }),
  v.description('Information about a tag.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const AccessPointNotFoundExceptionSchema = v.any()

export type AccessPointNotFoundExceptionSchema = v.InferOutput<
  typeof AccessPointNotFoundExceptionSchema
>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsExceptionSchema = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const DuplicateTagKeysExceptionSchema = v.any()

export type DuplicateTagKeysExceptionSchema = v.InferOutput<typeof DuplicateTagKeysExceptionSchema>

export const SecurityGroupIdSchema = v.string()

export type SecurityGroupIdSchema = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = v.array(SecurityGroupIdSchema)

export type SecurityGroupsSchema = v.InferOutput<typeof SecurityGroupsSchema>

export const ApplySecurityGroupsToLoadBalancerOutputSchema = v.pipe(
  v.partial(
    v.object({
      SecurityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description('The IDs of the security groups associated with the load balancer.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of ApplySecurityGroupsToLoadBalancer.'),
  v.metadata({ examples: [{ SecurityGroups: ['sg-fc448899'] }] }),
)

export type ApplySecurityGroupsToLoadBalancerOutputSchema = v.InferOutput<
  typeof ApplySecurityGroupsToLoadBalancerOutputSchema
>

export const InvalidConfigurationRequestExceptionSchema = v.any()

export type InvalidConfigurationRequestExceptionSchema = v.InferOutput<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const InvalidSecurityGroupExceptionSchema = v.any()

export type InvalidSecurityGroupExceptionSchema = v.InferOutput<
  typeof InvalidSecurityGroupExceptionSchema
>

export const SubnetIdSchema = v.string()

export type SubnetIdSchema = v.InferOutput<typeof SubnetIdSchema>

export const SubnetsSchema = v.array(SubnetIdSchema)

export type SubnetsSchema = v.InferOutput<typeof SubnetsSchema>

export const AttachLoadBalancerToSubnetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Subnets: v.intersect([
        SubnetsSchema,
        v.pipe(v.any(), v.description('The IDs of the subnets attached to the load balancer.')),
      ]),
    }),
  ),
  v.description('Contains the output of AttachLoadBalancerToSubnets.'),
  v.metadata({ examples: [{ Subnets: ['subnet-15aaab61', 'subnet-0ecac448'] }] }),
)

export type AttachLoadBalancerToSubnetsOutputSchema = v.InferOutput<
  typeof AttachLoadBalancerToSubnetsOutputSchema
>

export const SubnetNotFoundExceptionSchema = v.any()

export type SubnetNotFoundExceptionSchema = v.InferOutput<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = v.any()

export type InvalidSubnetExceptionSchema = v.InferOutput<typeof InvalidSubnetExceptionSchema>

export const HealthCheckTargetSchema = v.string()

export type HealthCheckTargetSchema = v.InferOutput<typeof HealthCheckTargetSchema>

export const HealthCheckIntervalSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(300),
)

export type HealthCheckIntervalSchema = v.InferOutput<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(60),
)

export type HealthCheckTimeoutSchema = v.InferOutput<typeof HealthCheckTimeoutSchema>

export const UnhealthyThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(10),
)

export type UnhealthyThresholdSchema = v.InferOutput<typeof UnhealthyThresholdSchema>

export const HealthyThresholdSchema = v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(10))

export type HealthyThresholdSchema = v.InferOutput<typeof HealthyThresholdSchema>

export const HealthCheckSchema = v.pipe(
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
)

export type HealthCheckSchema = v.InferOutput<typeof HealthCheckSchema>

export const ConfigureHealthCheckOutputSchema = v.pipe(
  v.partial(
    v.object({
      HealthCheck: v.intersect([
        HealthCheckSchema,
        v.pipe(v.any(), v.description('The updated health check.')),
      ]),
    }),
  ),
  v.description('Contains the output of ConfigureHealthCheck.'),
  v.metadata({
    examples: [
      {
        HealthCheck: {
          HealthyThreshold: 2,
          Interval: 30,
          Target: 'HTTP:80/png',
          Timeout: 3,
          UnhealthyThreshold: 2,
        },
      },
    ],
  }),
)

export type ConfigureHealthCheckOutputSchema = v.InferOutput<
  typeof ConfigureHealthCheckOutputSchema
>

export const CreateAppCookieStickinessPolicyOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output for CreateAppCookieStickinessPolicy.'),
)

export type CreateAppCookieStickinessPolicyOutputSchema = v.InferOutput<
  typeof CreateAppCookieStickinessPolicyOutputSchema
>

export const DuplicatePolicyNameExceptionSchema = v.any()

export type DuplicatePolicyNameExceptionSchema = v.InferOutput<
  typeof DuplicatePolicyNameExceptionSchema
>

export const TooManyPoliciesExceptionSchema = v.any()

export type TooManyPoliciesExceptionSchema = v.InferOutput<typeof TooManyPoliciesExceptionSchema>

export const CreateLBCookieStickinessPolicyOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output for CreateLBCookieStickinessPolicy.'),
)

export type CreateLBCookieStickinessPolicyOutputSchema = v.InferOutput<
  typeof CreateLBCookieStickinessPolicyOutputSchema
>

export const DNSNameSchema = v.string()

export type DNSNameSchema = v.InferOutput<typeof DNSNameSchema>

export const CreateAccessPointOutputSchema = v.pipe(
  v.partial(
    v.object({
      DNSName: v.intersect([
        DNSNameSchema,
        v.pipe(v.any(), v.description('The DNS name of the load balancer.')),
      ]),
    }),
  ),
  v.description('Contains the output for CreateLoadBalancer.'),
  v.metadata({
    examples: [{ DNSName: 'internal-my-load-balancer-123456789.us-west-2.elb.amazonaws.com' }],
  }),
)

export type CreateAccessPointOutputSchema = v.InferOutput<typeof CreateAccessPointOutputSchema>

export const ProtocolSchema = v.string()

export type ProtocolSchema = v.InferOutput<typeof ProtocolSchema>

export const AccessPointPortSchema = v.pipe(v.number(), v.integer())

export type AccessPointPortSchema = v.InferOutput<typeof AccessPointPortSchema>

export const InstancePortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type InstancePortSchema = v.InferOutput<typeof InstancePortSchema>

export const SSLCertificateIdSchema = v.string()

export type SSLCertificateIdSchema = v.InferOutput<typeof SSLCertificateIdSchema>

export const ListenerSchema = v.pipe(
  v.object({
    Protocol: v.intersect([
      ProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
        ),
      ),
    ]),
    LoadBalancerPort: v.intersect([
      AccessPointPortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
        ),
      ),
    ]),
    InstanceProtocol: v.optional(
      v.intersect([
        ProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
          ),
        ),
      ]),
    ),
    InstancePort: v.intersect([
      InstancePortSchema,
      v.pipe(v.any(), v.description('The port on which the instance is listening.')),
    ]),
    SSLCertificateId: v.optional(
      v.intersect([
        SSLCertificateIdSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the server certificate.')),
      ]),
    ),
  }),
  v.description(
    '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
  ),
)

export type ListenerSchema = v.InferOutput<typeof ListenerSchema>

export const AvailabilityZoneSchema = v.string()

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const DuplicateAccessPointNameExceptionSchema = v.any()

export type DuplicateAccessPointNameExceptionSchema = v.InferOutput<
  typeof DuplicateAccessPointNameExceptionSchema
>

export const TooManyAccessPointsExceptionSchema = v.any()

export type TooManyAccessPointsExceptionSchema = v.InferOutput<
  typeof TooManyAccessPointsExceptionSchema
>

export const CertificateNotFoundExceptionSchema = v.any()

export type CertificateNotFoundExceptionSchema = v.InferOutput<
  typeof CertificateNotFoundExceptionSchema
>

export const InvalidSchemeExceptionSchema = v.any()

export type InvalidSchemeExceptionSchema = v.InferOutput<typeof InvalidSchemeExceptionSchema>

export const UnsupportedProtocolExceptionSchema = v.any()

export type UnsupportedProtocolExceptionSchema = v.InferOutput<
  typeof UnsupportedProtocolExceptionSchema
>

export const OperationNotPermittedExceptionSchema = v.any()

export type OperationNotPermittedExceptionSchema = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const CreateLoadBalancerListenerOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the parameters for CreateLoadBalancerListener.'),
)

export type CreateLoadBalancerListenerOutputSchema = v.InferOutput<
  typeof CreateLoadBalancerListenerOutputSchema
>

export const DuplicateListenerExceptionSchema = v.any()

export type DuplicateListenerExceptionSchema = v.InferOutput<
  typeof DuplicateListenerExceptionSchema
>

export const CreateLoadBalancerPolicyOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of CreateLoadBalancerPolicy.'),
)

export type CreateLoadBalancerPolicyOutputSchema = v.InferOutput<
  typeof CreateLoadBalancerPolicyOutputSchema
>

export const AttributeNameSchema = v.string()

export type AttributeNameSchema = v.InferOutput<typeof AttributeNameSchema>

export const AttributeValueSchema = v.string()

export type AttributeValueSchema = v.InferOutput<typeof AttributeValueSchema>

export const PolicyAttributeSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        AttributeNameSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      AttributeValue: v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
  ),
  v.description('Information about a policy attribute.'),
)

export type PolicyAttributeSchema = v.InferOutput<typeof PolicyAttributeSchema>

export const PolicyTypeNotFoundExceptionSchema = v.any()

export type PolicyTypeNotFoundExceptionSchema = v.InferOutput<
  typeof PolicyTypeNotFoundExceptionSchema
>

export const DeleteAccessPointOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of DeleteLoadBalancer.'),
)

export type DeleteAccessPointOutputSchema = v.InferOutput<typeof DeleteAccessPointOutputSchema>

export const DeleteLoadBalancerListenerOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of DeleteLoadBalancerListeners.'),
)

export type DeleteLoadBalancerListenerOutputSchema = v.InferOutput<
  typeof DeleteLoadBalancerListenerOutputSchema
>

export const DeleteLoadBalancerPolicyOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of DeleteLoadBalancerPolicy.'),
)

export type DeleteLoadBalancerPolicyOutputSchema = v.InferOutput<
  typeof DeleteLoadBalancerPolicyOutputSchema
>

export const InstanceIdSchema = v.string()

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The instance ID.')),
      ]),
    }),
  ),
  v.description('The ID of an EC2 instance.'),
)

export type InstanceSchema = v.InferOutput<typeof InstanceSchema>

export const InstancesSchema = v.array(InstanceSchema)

export type InstancesSchema = v.InferOutput<typeof InstancesSchema>

export const DeregisterEndPointsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Instances: v.intersect([
        InstancesSchema,
        v.pipe(
          v.any(),
          v.description('The remaining instances registered with the load balancer.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of DeregisterInstancesFromLoadBalancer.'),
  v.metadata({
    examples: [{ Instances: [{ InstanceId: 'i-207d9717' }, { InstanceId: 'i-afefb49b' }] }],
  }),
)

export type DeregisterEndPointsOutputSchema = v.InferOutput<typeof DeregisterEndPointsOutputSchema>

export const InvalidEndPointExceptionSchema = v.any()

export type InvalidEndPointExceptionSchema = v.InferOutput<typeof InvalidEndPointExceptionSchema>

export const NameSchema = v.string()

export type NameSchema = v.InferOutput<typeof NameSchema>

export const MaxSchema = v.string()

export type MaxSchema = v.InferOutput<typeof MaxSchema>

export const LimitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>classic-listeners</p> </li> <li> <p>classic-load-balancers</p> </li> <li> <p>classic-registered-instances</p> </li> </ul>',
          ),
        ),
      ]),
      Max: v.intersect([
        MaxSchema,
        v.pipe(v.any(), v.description('The maximum value of the limit.')),
      ]),
    }),
  ),
  v.description('Information about an Elastic Load Balancing resource limit for your AWS account.'),
)

export type LimitSchema = v.InferOutput<typeof LimitSchema>

export const LimitsSchema = v.array(LimitSchema)

export type LimitsSchema = v.InferOutput<typeof LimitsSchema>

export const MarkerSchema = v.string()

export type MarkerSchema = v.InferOutput<typeof MarkerSchema>

export const DescribeAccountLimitsOutputSchema = v.partial(
  v.object({
    Limits: v.intersect([
      LimitsSchema,
      v.pipe(v.any(), v.description('Information about the limits.')),
    ]),
    NextMarker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeAccountLimitsOutputSchema = v.InferOutput<
  typeof DescribeAccountLimitsOutputSchema
>

export const StateSchema = v.string()

export type StateSchema = v.InferOutput<typeof StateSchema>

export const ReasonCodeSchema = v.string()

export type ReasonCodeSchema = v.InferOutput<typeof ReasonCodeSchema>

export const DescriptionSchema = v.string()

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const InstanceStateSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The ID of the instance.')),
      ]),
      State: v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of the instance.</p> <p>Valid values: <code>InService</code> | <code>OutOfService</code> | <code>Unknown</code> </p>',
          ),
        ),
      ]),
      ReasonCode: v.intersect([
        ReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the cause of <code>OutOfService</code> instances. Specifically, whether the cause is Elastic Load Balancing or the instance.</p> <p>Valid values: <code>ELB</code> | <code>Instance</code> | <code>N/A</code> </p>',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the instance state. This string can contain one or more of the following messages.</p> <ul> <li> <p> <code>N/A</code> </p> </li> <li> <p> <code>A transient error occurred. Please try again later.</code> </p> </li> <li> <p> <code>Instance has failed at least the UnhealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance has not passed the configured HealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance registration is still in progress.</code> </p> </li> <li> <p> <code>Instance is in the EC2 Availability Zone for which LoadBalancer is not configured to route traffic to.</code> </p> </li> <li> <p> <code>Instance is not currently registered with the LoadBalancer.</code> </p> </li> <li> <p> <code>Instance deregistration currently in progress.</code> </p> </li> <li> <p> <code>Disable Availability Zone is currently in progress.</code> </p> </li> <li> <p> <code>Instance is in pending state.</code> </p> </li> <li> <p> <code>Instance is in stopped state.</code> </p> </li> <li> <p> <code>Instance is in terminated state.</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the state of an EC2 instance.'),
)

export type InstanceStateSchema = v.InferOutput<typeof InstanceStateSchema>

export const InstanceStatesSchema = v.array(InstanceStateSchema)

export type InstanceStatesSchema = v.InferOutput<typeof InstanceStatesSchema>

export const DescribeEndPointStateOutputSchema = v.pipe(
  v.partial(
    v.object({
      InstanceStates: v.intersect([
        InstanceStatesSchema,
        v.pipe(v.any(), v.description('Information about the health of the instances.')),
      ]),
    }),
  ),
  v.description('Contains the output for DescribeInstanceHealth.'),
  v.metadata({
    examples: [
      {
        InstanceStates: [
          { Description: 'N/A', InstanceId: 'i-207d9717', ReasonCode: 'N/A', State: 'InService' },
          { Description: 'N/A', InstanceId: 'i-afefb49b', ReasonCode: 'N/A', State: 'InService' },
        ],
      },
    ],
  }),
)

export type DescribeEndPointStateOutputSchema = v.InferOutput<
  typeof DescribeEndPointStateOutputSchema
>

export const CrossZoneLoadBalancingEnabledSchema = v.boolean()

export type CrossZoneLoadBalancingEnabledSchema = v.InferOutput<
  typeof CrossZoneLoadBalancingEnabledSchema
>

export const CrossZoneLoadBalancingSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      CrossZoneLoadBalancingEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether cross-zone load balancing is enabled for the load balancer.',
        ),
      ),
    ]),
  }),
  v.description('Information about the <code>CrossZoneLoadBalancing</code> attribute.'),
)

export type CrossZoneLoadBalancingSchema = v.InferOutput<typeof CrossZoneLoadBalancingSchema>

export const AccessLogEnabledSchema = v.boolean()

export type AccessLogEnabledSchema = v.InferOutput<typeof AccessLogEnabledSchema>

export const S3BucketNameSchema = v.string()

export type S3BucketNameSchema = v.InferOutput<typeof S3BucketNameSchema>

export const AccessLogIntervalSchema = v.pipe(v.number(), v.integer())

export type AccessLogIntervalSchema = v.InferOutput<typeof AccessLogIntervalSchema>

export const AccessLogPrefixSchema = v.string()

export type AccessLogPrefixSchema = v.InferOutput<typeof AccessLogPrefixSchema>

export const AccessLogSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      AccessLogEnabledSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether access logs are enabled for the load balancer.'),
      ),
    ]),
    S3BucketName: v.optional(
      v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon S3 bucket where the access logs are stored.'),
        ),
      ]),
    ),
    EmitInterval: v.optional(
      v.intersect([
        AccessLogIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
          ),
        ),
      ]),
    ),
    S3BucketPrefix: v.optional(
      v.intersect([
        AccessLogPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the <code>AccessLog</code> attribute.'),
)

export type AccessLogSchema = v.InferOutput<typeof AccessLogSchema>

export const ConnectionDrainingEnabledSchema = v.boolean()

export type ConnectionDrainingEnabledSchema = v.InferOutput<typeof ConnectionDrainingEnabledSchema>

export const ConnectionDrainingTimeoutSchema = v.pipe(v.number(), v.integer())

export type ConnectionDrainingTimeoutSchema = v.InferOutput<typeof ConnectionDrainingTimeoutSchema>

export const ConnectionDrainingSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      ConnectionDrainingEnabledSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether connection draining is enabled for the load balancer.'),
      ),
    ]),
    Timeout: v.optional(
      v.intersect([
        ConnectionDrainingTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the <code>ConnectionDraining</code> attribute.'),
)

export type ConnectionDrainingSchema = v.InferOutput<typeof ConnectionDrainingSchema>

export const IdleTimeoutSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600))

export type IdleTimeoutSchema = v.InferOutput<typeof IdleTimeoutSchema>

export const ConnectionSettingsSchema = v.pipe(
  v.object({
    IdleTimeout: v.intersect([
      IdleTimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
        ),
      ),
    ]),
  }),
  v.description('Information about the <code>ConnectionSettings</code> attribute.'),
)

export type ConnectionSettingsSchema = v.InferOutput<typeof ConnectionSettingsSchema>

export const AdditionalAttributeKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9.]+$/),
  v.maxCodePoints(256),
)

export type AdditionalAttributeKeySchema = v.InferOutput<typeof AdditionalAttributeKeySchema>

export const AdditionalAttributeValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9.]+$/),
  v.maxCodePoints(256),
)

export type AdditionalAttributeValueSchema = v.InferOutput<typeof AdditionalAttributeValueSchema>

export const AdditionalAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        AdditionalAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the attribute.</p> <p>The following attribute is supported.</p> <ul> <li> <p> <code>elb.http.desyncmitigationmode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      Value: v.intersect([
        AdditionalAttributeValueSchema,
        v.pipe(v.any(), v.description('This value of the attribute.')),
      ]),
    }),
  ),
  v.description('Information about additional load balancer attributes.'),
)

export type AdditionalAttributeSchema = v.InferOutput<typeof AdditionalAttributeSchema>

export const AdditionalAttributesSchema = v.pipe(
  v.array(AdditionalAttributeSchema),
  v.maxLength(10),
)

export type AdditionalAttributesSchema = v.InferOutput<typeof AdditionalAttributesSchema>

export const LoadBalancerAttributesSchema = v.pipe(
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
)

export type LoadBalancerAttributesSchema = v.InferOutput<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerAttributes: v.intersect([
        LoadBalancerAttributesSchema,
        v.pipe(v.any(), v.description('Information about the load balancer attributes.')),
      ]),
    }),
  ),
  v.description('Contains the output of DescribeLoadBalancerAttributes.'),
  v.metadata({
    examples: [
      {
        LoadBalancerAttributes: {
          AccessLog: { Enabled: false },
          ConnectionDraining: { Enabled: false, Timeout: 300 },
          ConnectionSettings: { IdleTimeout: 60 },
          CrossZoneLoadBalancing: { Enabled: false },
        },
      },
    ],
  }),
)

export type DescribeLoadBalancerAttributesOutputSchema = v.InferOutput<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const LoadBalancerAttributeNotFoundExceptionSchema = v.any()

export type LoadBalancerAttributeNotFoundExceptionSchema = v.InferOutput<
  typeof LoadBalancerAttributeNotFoundExceptionSchema
>

export const PolicyNameSchema = v.string()

export type PolicyNameSchema = v.InferOutput<typeof PolicyNameSchema>

export const PolicyTypeNameSchema = v.string()

export type PolicyTypeNameSchema = v.InferOutput<typeof PolicyTypeNameSchema>

export const PolicyAttributeDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        AttributeNameSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      AttributeValue: v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
  ),
  v.description('Information about a policy attribute.'),
)

export type PolicyAttributeDescriptionSchema = v.InferOutput<
  typeof PolicyAttributeDescriptionSchema
>

export const PolicyAttributeDescriptionsSchema = v.array(PolicyAttributeDescriptionSchema)

export type PolicyAttributeDescriptionsSchema = v.InferOutput<
  typeof PolicyAttributeDescriptionsSchema
>

export const PolicyDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The name of the policy.')),
      ]),
      PolicyTypeName: v.intersect([
        PolicyTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the policy type.')),
      ]),
      PolicyAttributeDescriptions: v.intersect([
        PolicyAttributeDescriptionsSchema,
        v.pipe(v.any(), v.description('The policy attributes.')),
      ]),
    }),
  ),
  v.description('Information about a policy.'),
)

export type PolicyDescriptionSchema = v.InferOutput<typeof PolicyDescriptionSchema>

export const PolicyDescriptionsSchema = v.array(PolicyDescriptionSchema)

export type PolicyDescriptionsSchema = v.InferOutput<typeof PolicyDescriptionsSchema>

export const DescribeLoadBalancerPoliciesOutputSchema = v.pipe(
  v.partial(
    v.object({
      PolicyDescriptions: v.intersect([
        PolicyDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about the policies.')),
      ]),
    }),
  ),
  v.description('Contains the output of DescribeLoadBalancerPolicies.'),
  v.metadata({
    examples: [
      {
        PolicyDescriptions: [
          {
            PolicyAttributeDescriptions: [
              { AttributeName: 'PublicKeyPolicyName', AttributeValue: 'my-PublicKey-policy' },
            ],
            PolicyName: 'my-authentication-policy',
            PolicyTypeName: 'BackendServerAuthenticationPolicyType',
          },
        ],
      },
    ],
  }),
)

export type DescribeLoadBalancerPoliciesOutputSchema = v.InferOutput<
  typeof DescribeLoadBalancerPoliciesOutputSchema
>

export const PolicyNotFoundExceptionSchema = v.any()

export type PolicyNotFoundExceptionSchema = v.InferOutput<typeof PolicyNotFoundExceptionSchema>

export const AttributeTypeSchema = v.string()

export type AttributeTypeSchema = v.InferOutput<typeof AttributeTypeSchema>

export const DefaultValueSchema = v.string()

export type DefaultValueSchema = v.InferOutput<typeof DefaultValueSchema>

export const CardinalitySchema = v.string()

export type CardinalitySchema = v.InferOutput<typeof CardinalitySchema>

export const PolicyAttributeTypeDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        AttributeNameSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      AttributeType: v.intersect([
        AttributeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the attribute. For example, <code>Boolean</code> or <code>Integer</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the attribute.')),
      ]),
      DefaultValue: v.intersect([
        DefaultValueSchema,
        v.pipe(v.any(), v.description('The default value of the attribute, if applicable.')),
      ]),
      Cardinality: v.intersect([
        CardinalitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cardinality of the attribute.</p> <p>Valid values:</p> <ul> <li> <p>ONE(1) : Single value required</p> </li> <li> <p>ZERO_OR_ONE(0..1) : Up to one value is allowed</p> </li> <li> <p>ZERO_OR_MORE(0..*) : Optional. Multiple values are allowed</p> </li> <li> <p>ONE_OR_MORE(1..*0) : Required. Multiple values are allowed</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a policy attribute type.'),
)

export type PolicyAttributeTypeDescriptionSchema = v.InferOutput<
  typeof PolicyAttributeTypeDescriptionSchema
>

export const PolicyAttributeTypeDescriptionsSchema = v.array(PolicyAttributeTypeDescriptionSchema)

export type PolicyAttributeTypeDescriptionsSchema = v.InferOutput<
  typeof PolicyAttributeTypeDescriptionsSchema
>

export const PolicyTypeDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      PolicyTypeName: v.intersect([
        PolicyTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the policy type.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the policy type.')),
      ]),
      PolicyAttributeTypeDescriptions: v.intersect([
        PolicyAttributeTypeDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the policy attributes associated with the policies defined by Elastic Load Balancing.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a policy type.'),
)

export type PolicyTypeDescriptionSchema = v.InferOutput<typeof PolicyTypeDescriptionSchema>

export const PolicyTypeDescriptionsSchema = v.array(PolicyTypeDescriptionSchema)

export type PolicyTypeDescriptionsSchema = v.InferOutput<typeof PolicyTypeDescriptionsSchema>

export const DescribeLoadBalancerPolicyTypesOutputSchema = v.pipe(
  v.partial(
    v.object({
      PolicyTypeDescriptions: v.intersect([
        PolicyTypeDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about the policy types.')),
      ]),
    }),
  ),
  v.description('Contains the output of DescribeLoadBalancerPolicyTypes.'),
  v.metadata({
    examples: [
      {
        PolicyTypeDescriptions: [
          {
            Description:
              'Policy that controls whether to include the IP address and port of the originating request for TCP messages. This policy operates on TCP listeners only.',
            PolicyAttributeTypeDescriptions: [
              { AttributeName: 'ProxyProtocol', AttributeType: 'Boolean', Cardinality: 'ONE' },
            ],
            PolicyTypeName: 'ProxyProtocolPolicyType',
          },
        ],
      },
    ],
  }),
)

export type DescribeLoadBalancerPolicyTypesOutputSchema = v.InferOutput<
  typeof DescribeLoadBalancerPolicyTypesOutputSchema
>

export const PolicyNamesSchema = v.array(PolicyNameSchema)

export type PolicyNamesSchema = v.InferOutput<typeof PolicyNamesSchema>

export const ListenerDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([ListenerSchema, v.pipe(v.any(), v.description('The listener.'))]),
      PolicyNames: v.intersect([
        PolicyNamesSchema,
        v.pipe(
          v.any(),
          v.description('The policies. If there are no policies enabled, the list is empty.'),
        ),
      ]),
    }),
  ),
  v.description('The policies enabled for a listener.'),
)

export type ListenerDescriptionSchema = v.InferOutput<typeof ListenerDescriptionSchema>

export const ListenerDescriptionsSchema = v.array(ListenerDescriptionSchema)

export type ListenerDescriptionsSchema = v.InferOutput<typeof ListenerDescriptionsSchema>

export const CookieNameSchema = v.string()

export type CookieNameSchema = v.InferOutput<typeof CookieNameSchema>

export const AppCookieStickinessPolicySchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mnemonic name for the policy being created. The name must be unique within a set of policies for this load balancer.',
          ),
        ),
      ]),
      CookieName: v.intersect([
        CookieNameSchema,
        v.pipe(v.any(), v.description('The name of the application cookie used for stickiness.')),
      ]),
    }),
  ),
  v.description('Information about a policy for application-controlled session stickiness.'),
)

export type AppCookieStickinessPolicySchema = v.InferOutput<typeof AppCookieStickinessPolicySchema>

export const AppCookieStickinessPoliciesSchema = v.array(AppCookieStickinessPolicySchema)

export type AppCookieStickinessPoliciesSchema = v.InferOutput<
  typeof AppCookieStickinessPoliciesSchema
>

export const CookieExpirationPeriodSchema = v.pipe(v.number(), v.integer())

export type CookieExpirationPeriodSchema = v.InferOutput<typeof CookieExpirationPeriodSchema>

export const LBCookieStickinessPolicySchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the policy. This name must be unique within the set of policies for this load balancer.',
          ),
        ),
      ]),
      CookieExpirationPeriod: v.intersect([
        CookieExpirationPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period, in seconds, after which the cookie should be considered stale. If this parameter is not specified, the stickiness session lasts for the duration of the browser session.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a policy for duration-based session stickiness.'),
)

export type LBCookieStickinessPolicySchema = v.InferOutput<typeof LBCookieStickinessPolicySchema>

export const LBCookieStickinessPoliciesSchema = v.array(LBCookieStickinessPolicySchema)

export type LBCookieStickinessPoliciesSchema = v.InferOutput<
  typeof LBCookieStickinessPoliciesSchema
>

export const PoliciesSchema = v.pipe(
  v.partial(
    v.object({
      AppCookieStickinessPolicies: v.intersect([
        AppCookieStickinessPoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stickiness policies created using <a>CreateAppCookieStickinessPolicy</a>.',
          ),
        ),
      ]),
      LBCookieStickinessPolicies: v.intersect([
        LBCookieStickinessPoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stickiness policies created using <a>CreateLBCookieStickinessPolicy</a>.',
          ),
        ),
      ]),
      OtherPolicies: v.intersect([
        PolicyNamesSchema,
        v.pipe(v.any(), v.description('The policies other than the stickiness policies.')),
      ]),
    }),
  ),
  v.description('The policies for a load balancer.'),
)

export type PoliciesSchema = v.InferOutput<typeof PoliciesSchema>

export const BackendServerDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      InstancePort: v.intersect([
        InstancePortSchema,
        v.pipe(v.any(), v.description('The port on which the EC2 instance is listening.')),
      ]),
      PolicyNames: v.intersect([
        PolicyNamesSchema,
        v.pipe(v.any(), v.description('The names of the policies enabled for the EC2 instance.')),
      ]),
    }),
  ),
  v.description('Information about the configuration of an EC2 instance.'),
)

export type BackendServerDescriptionSchema = v.InferOutput<typeof BackendServerDescriptionSchema>

export const BackendServerDescriptionsSchema = v.array(BackendServerDescriptionSchema)

export type BackendServerDescriptionsSchema = v.InferOutput<typeof BackendServerDescriptionsSchema>

export const AvailabilityZonesSchema = v.array(AvailabilityZoneSchema)

export type AvailabilityZonesSchema = v.InferOutput<typeof AvailabilityZonesSchema>

export const VPCIdSchema = v.string()

export type VPCIdSchema = v.InferOutput<typeof VPCIdSchema>

export const SecurityGroupOwnerAliasSchema = v.string()

export type SecurityGroupOwnerAliasSchema = v.InferOutput<typeof SecurityGroupOwnerAliasSchema>

export const SecurityGroupNameSchema = v.string()

export type SecurityGroupNameSchema = v.InferOutput<typeof SecurityGroupNameSchema>

export const SourceSecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      OwnerAlias: v.intersect([
        SecurityGroupOwnerAliasSchema,
        v.pipe(v.any(), v.description('The owner of the security group.')),
      ]),
      GroupName: v.intersect([
        SecurityGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the security group.')),
      ]),
    }),
  ),
  v.description('Information about a source security group.'),
)

export type SourceSecurityGroupSchema = v.InferOutput<typeof SourceSecurityGroupSchema>

export const CreatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedTimeSchema = v.InferOutput<typeof CreatedTimeSchema>

export const LoadBalancerSchemeSchema = v.string()

export type LoadBalancerSchemeSchema = v.InferOutput<typeof LoadBalancerSchemeSchema>

export const LoadBalancerDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerName: v.intersect([
        AccessPointNameSchema,
        v.pipe(v.any(), v.description('The name of the load balancer.')),
      ]),
      DNSName: v.intersect([
        DNSNameSchema,
        v.pipe(v.any(), v.description('The DNS name of the load balancer.')),
      ]),
      CanonicalHostedZoneName: v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DNS name of the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/using-domain-names-with-elb.html">Configure a Custom Domain Name</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          ),
        ),
      ]),
      CanonicalHostedZoneNameID: v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Route 53 hosted zone for the load balancer.'),
        ),
      ]),
      ListenerDescriptions: v.intersect([
        ListenerDescriptionsSchema,
        v.pipe(v.any(), v.description('The listeners for the load balancer.')),
      ]),
      Policies: v.intersect([
        PoliciesSchema,
        v.pipe(v.any(), v.description('The policies defined for the load balancer.')),
      ]),
      BackendServerDescriptions: v.intersect([
        BackendServerDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about your EC2 instances.')),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(v.any(), v.description('The Availability Zones for the load balancer.')),
      ]),
      Subnets: v.intersect([
        SubnetsSchema,
        v.pipe(v.any(), v.description('The IDs of the subnets for the load balancer.')),
      ]),
      VPCId: v.intersect([
        VPCIdSchema,
        v.pipe(v.any(), v.description('The ID of the VPC for the load balancer.')),
      ]),
      Instances: v.intersect([
        InstancesSchema,
        v.pipe(v.any(), v.description('The IDs of the instances for the load balancer.')),
      ]),
      HealthCheck: v.intersect([
        HealthCheckSchema,
        v.pipe(
          v.any(),
          v.description('Information about the health checks conducted on the load balancer.'),
        ),
      ]),
      SourceSecurityGroup: v.intersect([
        SourceSecurityGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security group for the load balancer, which you can use as part of your inbound rules for your registered instances. To only allow traffic from load balancers, add a security group rule that specifies this source security group as the inbound source.',
          ),
        ),
      ]),
      SecurityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security groups for the load balancer. Valid only for load balancers in a VPC.',
          ),
        ),
      ]),
      CreatedTime: v.intersect([
        CreatedTimeSchema,
        v.pipe(v.any(), v.description('The date and time the load balancer was created.')),
      ]),
      Scheme: v.intersect([
        LoadBalancerSchemeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of load balancer. Valid only for load balancers in a VPC.</p> <p>If <code>Scheme</code> is <code>internet-facing</code>, the load balancer has a public DNS name that resolves to a public IP address.</p> <p>If <code>Scheme</code> is <code>internal</code>, the load balancer has a public DNS name that resolves to a private IP address.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a load balancer.'),
)

export type LoadBalancerDescriptionSchema = v.InferOutput<typeof LoadBalancerDescriptionSchema>

export const LoadBalancerDescriptionsSchema = v.array(LoadBalancerDescriptionSchema)

export type LoadBalancerDescriptionsSchema = v.InferOutput<typeof LoadBalancerDescriptionsSchema>

export const DescribeAccessPointsOutputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerDescriptions: v.intersect([
        LoadBalancerDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about the load balancers.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the parameters for DescribeLoadBalancers.'),
  v.metadata({
    examples: [
      {
        LoadBalancerDescriptions: [
          {
            AvailabilityZones: ['us-west-2a'],
            BackendServerDescriptions: [
              { InstancePort: 80, PolicyNames: ['my-ProxyProtocol-policy'] },
            ],
            CanonicalHostedZoneName: 'my-load-balancer-1234567890.us-west-2.elb.amazonaws.com',
            CanonicalHostedZoneNameID: 'Z3DZXE0EXAMPLE',
            CreatedTime: '2015-03-19T03:24:02.650Z',
            DNSName: 'my-load-balancer-1234567890.us-west-2.elb.amazonaws.com',
            HealthCheck: {
              HealthyThreshold: 2,
              Interval: 30,
              Target: 'HTTP:80/png',
              Timeout: 3,
              UnhealthyThreshold: 2,
            },
            Instances: [{ InstanceId: 'i-207d9717' }, { InstanceId: 'i-afefb49b' }],
            ListenerDescriptions: [
              {
                Listener: {
                  InstancePort: 80,
                  InstanceProtocol: 'HTTP',
                  LoadBalancerPort: 80,
                  Protocol: 'HTTP',
                },
                PolicyNames: [],
              },
              {
                Listener: {
                  InstancePort: 443,
                  InstanceProtocol: 'HTTPS',
                  LoadBalancerPort: 443,
                  Protocol: 'HTTPS',
                  SSLCertificateId: 'arn:aws:iam::123456789012:server-certificate/my-server-cert',
                },
                PolicyNames: ['ELBSecurityPolicy-2015-03'],
              },
            ],
            LoadBalancerName: 'my-load-balancer',
            Policies: {
              AppCookieStickinessPolicies: [],
              LBCookieStickinessPolicies: [
                { CookieExpirationPeriod: 60, PolicyName: 'my-duration-cookie-policy' },
              ],
              OtherPolicies: [
                'my-PublicKey-policy',
                'my-authentication-policy',
                'my-SSLNegotiation-policy',
                'my-ProxyProtocol-policy',
                'ELBSecurityPolicy-2015-03',
              ],
            },
            Scheme: 'internet-facing',
            SecurityGroups: ['sg-a61988c3'],
            SourceSecurityGroup: { GroupName: 'my-elb-sg', OwnerAlias: '123456789012' },
            Subnets: ['subnet-15aaab61'],
            VPCId: 'vpc-a01106c2',
          },
        ],
      },
    ],
  }),
)

export type DescribeAccessPointsOutputSchema = v.InferOutput<
  typeof DescribeAccessPointsOutputSchema
>

export const DependencyThrottleExceptionSchema = v.any()

export type DependencyThrottleExceptionSchema = v.InferOutput<
  typeof DependencyThrottleExceptionSchema
>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const TagDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerName: v.intersect([
        AccessPointNameSchema,
        v.pipe(v.any(), v.description('The name of the load balancer.')),
      ]),
      Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
    }),
  ),
  v.description('The tags associated with a load balancer.'),
)

export type TagDescriptionSchema = v.InferOutput<typeof TagDescriptionSchema>

export const TagDescriptionsSchema = v.array(TagDescriptionSchema)

export type TagDescriptionsSchema = v.InferOutput<typeof TagDescriptionsSchema>

export const DescribeTagsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TagDescriptions: v.intersect([
        TagDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about the tags.')),
      ]),
    }),
  ),
  v.description('Contains the output for DescribeTags.'),
  v.metadata({
    examples: [
      {
        TagDescriptions: [
          {
            LoadBalancerName: 'my-load-balancer',
            Tags: [
              { Key: 'project', Value: 'lima' },
              { Key: 'department', Value: 'digital-media' },
            ],
          },
        ],
      },
    ],
  }),
)

export type DescribeTagsOutputSchema = v.InferOutput<typeof DescribeTagsOutputSchema>

export const DetachLoadBalancerFromSubnetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Subnets: v.intersect([
        SubnetsSchema,
        v.pipe(v.any(), v.description('The IDs of the remaining subnets for the load balancer.')),
      ]),
    }),
  ),
  v.description('Contains the output of DetachLoadBalancerFromSubnets.'),
  v.metadata({ examples: [{ Subnets: ['subnet-15aaab61'] }] }),
)

export type DetachLoadBalancerFromSubnetsOutputSchema = v.InferOutput<
  typeof DetachLoadBalancerFromSubnetsOutputSchema
>

export const RemoveAvailabilityZonesOutputSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(v.any(), v.description('The remaining Availability Zones for the load balancer.')),
      ]),
    }),
  ),
  v.description('Contains the output for DisableAvailabilityZonesForLoadBalancer.'),
  v.metadata({ examples: [{ AvailabilityZones: ['us-west-2b'] }] }),
)

export type RemoveAvailabilityZonesOutputSchema = v.InferOutput<
  typeof RemoveAvailabilityZonesOutputSchema
>

export const AddAvailabilityZonesOutputSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description('The updated list of Availability Zones for the load balancer.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of EnableAvailabilityZonesForLoadBalancer.'),
  v.metadata({ examples: [{ AvailabilityZones: ['us-west-2a', 'us-west-2b'] }] }),
)

export type AddAvailabilityZonesOutputSchema = v.InferOutput<
  typeof AddAvailabilityZonesOutputSchema
>

export const ModifyLoadBalancerAttributesOutputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerName: v.intersect([
        AccessPointNameSchema,
        v.pipe(v.any(), v.description('The name of the load balancer.')),
      ]),
      LoadBalancerAttributes: v.intersect([
        LoadBalancerAttributesSchema,
        v.pipe(v.any(), v.description('Information about the load balancer attributes.')),
      ]),
    }),
  ),
  v.description('Contains the output of ModifyLoadBalancerAttributes.'),
  v.metadata({
    examples: [
      {
        LoadBalancerAttributes: { ConnectionDraining: { Enabled: true, Timeout: 300 } },
        LoadBalancerName: 'my-load-balancer',
      },
    ],
  }),
)

export type ModifyLoadBalancerAttributesOutputSchema = v.InferOutput<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const RegisterEndPointsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Instances: v.intersect([
        InstancesSchema,
        v.pipe(v.any(), v.description('The updated list of instances for the load balancer.')),
      ]),
    }),
  ),
  v.description('Contains the output of RegisterInstancesWithLoadBalancer.'),
  v.metadata({
    examples: [
      {
        Instances: [
          { InstanceId: 'i-d6f6fae3' },
          { InstanceId: 'i-207d9717' },
          { InstanceId: 'i-afefb49b' },
        ],
      },
    ],
  }),
)

export type RegisterEndPointsOutputSchema = v.InferOutput<typeof RegisterEndPointsOutputSchema>

export const RemoveTagsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of RemoveTags.'),
)

export type RemoveTagsOutputSchema = v.InferOutput<typeof RemoveTagsOutputSchema>

export const TagKeyOnlySchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The name of the key.'))]),
    }),
  ),
  v.description('The key of a tag.'),
)

export type TagKeyOnlySchema = v.InferOutput<typeof TagKeyOnlySchema>

export const SetLoadBalancerListenerSSLCertificateOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of SetLoadBalancerListenerSSLCertificate.'),
)

export type SetLoadBalancerListenerSSLCertificateOutputSchema = v.InferOutput<
  typeof SetLoadBalancerListenerSSLCertificateOutputSchema
>

export const ListenerNotFoundExceptionSchema = v.any()

export type ListenerNotFoundExceptionSchema = v.InferOutput<typeof ListenerNotFoundExceptionSchema>

export const SetLoadBalancerPoliciesForBackendServerOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of SetLoadBalancerPoliciesForBackendServer.'),
)

export type SetLoadBalancerPoliciesForBackendServerOutputSchema = v.InferOutput<
  typeof SetLoadBalancerPoliciesForBackendServerOutputSchema
>

export const SetLoadBalancerPoliciesOfListenerOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of SetLoadBalancePoliciesOfListener.'),
)

export type SetLoadBalancerPoliciesOfListenerOutputSchema = v.InferOutput<
  typeof SetLoadBalancerPoliciesOfListenerOutputSchema
>

export const AddAvailabilityZonesInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    AvailabilityZones: v.intersect([
      AvailabilityZonesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Availability Zones. These must be in the same region as the load balancer.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for EnableAvailabilityZonesForLoadBalancer.'),
)

export type AddAvailabilityZonesInputSchema = v.InferOutput<typeof AddAvailabilityZonesInputSchema>

export const LoadBalancerNamesSchema = v.array(AccessPointNameSchema)

export type LoadBalancerNamesSchema = v.InferOutput<typeof LoadBalancerNamesSchema>

export const AddTagsInputSchema = v.pipe(
  v.object({
    LoadBalancerNames: v.intersect([
      LoadBalancerNamesSchema,
      v.pipe(
        v.any(),
        v.description('The name of the load balancer. You can specify one load balancer only.'),
      ),
    ]),
    Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
  }),
  v.description('Contains the parameters for AddTags.'),
)

export type AddTagsInputSchema = v.InferOutput<typeof AddTagsInputSchema>

export const ApplySecurityGroupsToLoadBalancerInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    SecurityGroups: v.intersect([
      SecurityGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs of the security groups to associate with the load balancer. Note that you cannot specify the name of the security group.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for ApplySecurityGroupsToLoadBalancer.'),
)

export type ApplySecurityGroupsToLoadBalancerInputSchema = v.InferOutput<
  typeof ApplySecurityGroupsToLoadBalancerInputSchema
>

export const AttachLoadBalancerToSubnetsInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    Subnets: v.intersect([
      SubnetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs of the subnets to add. You can add only one subnet per Availability Zone.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for AttachLoaBalancerToSubnets.'),
)

export type AttachLoadBalancerToSubnetsInputSchema = v.InferOutput<
  typeof AttachLoadBalancerToSubnetsInputSchema
>

export const ConfigureHealthCheckInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    HealthCheck: v.intersect([
      HealthCheckSchema,
      v.pipe(v.any(), v.description('The configuration information.')),
    ]),
  }),
  v.description('Contains the parameters for ConfigureHealthCheck.'),
)

export type ConfigureHealthCheckInputSchema = v.InferOutput<typeof ConfigureHealthCheckInputSchema>

export const ListenersSchema = v.array(ListenerSchema)

export type ListenersSchema = v.InferOutput<typeof ListenersSchema>

export const CreateAccessPointInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the load balancer.</p> <p>This name must be unique within your set of load balancers for the region, must have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and cannot begin or end with a hyphen.</p>',
        ),
      ),
    ]),
    Listeners: v.intersect([
      ListenersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The listeners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        ),
      ),
    ]),
    AvailabilityZones: v.optional(
      v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more Availability Zones from the same region as the load balancer.</p> <p>You must specify at least one Availability Zone.</p> <p>You can add more Availability Zones after you create the load balancer using <a>EnableAvailabilityZonesForLoadBalancer</a>.</p>',
          ),
        ),
      ]),
    ),
    Subnets: v.optional(
      v.intersect([
        SubnetsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of the subnets in your VPC to attach to the load balancer. Specify one subnet per Availability Zone specified in <code>AvailabilityZones</code>.',
          ),
        ),
      ]),
    ),
    SecurityGroups: v.optional(
      v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description('The IDs of the security groups to assign to the load balancer.'),
        ),
      ]),
    ),
    Scheme: v.optional(
      v.intersect([
        LoadBalancerSchemeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of a load balancer. Valid only for load balancers in a VPC.</p> <p>By default, Elastic Load Balancing creates an Internet-facing load balancer with a DNS name that resolves to public IP addresses. For more information about Internet-facing and Internal load balancers, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme">Load Balancer Scheme</a> in the <i>Elastic Load Balancing User Guide</i>.</p> <p>Specify <code>internal</code> to create a load balancer with a DNS name that resolves to private IP addresses.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags to assign to the load balancer.</p> <p>For more information about tagging your load balancer, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for CreateLoadBalancer.'),
)

export type CreateAccessPointInputSchema = v.InferOutput<typeof CreateAccessPointInputSchema>

export const CreateAppCookieStickinessPolicyInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
        ),
      ),
    ]),
    CookieName: v.intersect([
      CookieNameSchema,
      v.pipe(v.any(), v.description('The name of the application cookie used for stickiness.')),
    ]),
  }),
  v.description('Contains the parameters for CreateAppCookieStickinessPolicy.'),
)

export type CreateAppCookieStickinessPolicyInputSchema = v.InferOutput<
  typeof CreateAppCookieStickinessPolicyInputSchema
>

export const CreateLBCookieStickinessPolicyInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
        ),
      ),
    ]),
    CookieExpirationPeriod: v.optional(
      v.intersect([
        CookieExpirationPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period, in seconds, after which the cookie should be considered stale. If you do not specify this parameter, the default value is 0, which indicates that the sticky session should last for the duration of the browser session.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for CreateLBCookieStickinessPolicy.'),
)

export type CreateLBCookieStickinessPolicyInputSchema = v.InferOutput<
  typeof CreateLBCookieStickinessPolicyInputSchema
>

export const CreateLoadBalancerListenerInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    Listeners: v.intersect([ListenersSchema, v.pipe(v.any(), v.description('The listeners.'))]),
  }),
  v.description('Contains the parameters for CreateLoadBalancerListeners.'),
)

export type CreateLoadBalancerListenerInputSchema = v.InferOutput<
  typeof CreateLoadBalancerListenerInputSchema
>

export const PolicyAttributesSchema = v.array(PolicyAttributeSchema)

export type PolicyAttributesSchema = v.InferOutput<typeof PolicyAttributesSchema>

export const CreateLoadBalancerPolicyInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the load balancer policy to be created. This name must be unique within the set of policies for this load balancer.',
        ),
      ),
    ]),
    PolicyTypeName: v.intersect([
      PolicyTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the base policy type. To get the list of policy types, use <a>DescribeLoadBalancerPolicyTypes</a>.',
        ),
      ),
    ]),
    PolicyAttributes: v.optional(
      v.intersect([
        PolicyAttributesSchema,
        v.pipe(v.any(), v.description('The policy attributes.')),
      ]),
    ),
  }),
  v.description('Contains the parameters for CreateLoadBalancerPolicy.'),
)

export type CreateLoadBalancerPolicyInputSchema = v.InferOutput<
  typeof CreateLoadBalancerPolicyInputSchema
>

export const DeleteAccessPointInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
  }),
  v.description('Contains the parameters for DeleteLoadBalancer.'),
)

export type DeleteAccessPointInputSchema = v.InferOutput<typeof DeleteAccessPointInputSchema>

export const PortsSchema = v.array(AccessPointPortSchema)

export type PortsSchema = v.InferOutput<typeof PortsSchema>

export const DeleteLoadBalancerListenerInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    LoadBalancerPorts: v.intersect([
      PortsSchema,
      v.pipe(v.any(), v.description('The client port numbers of the listeners.')),
    ]),
  }),
  v.description('Contains the parameters for DeleteLoadBalancerListeners.'),
)

export type DeleteLoadBalancerListenerInputSchema = v.InferOutput<
  typeof DeleteLoadBalancerListenerInputSchema
>

export const DeleteLoadBalancerPolicyInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameSchema,
      v.pipe(v.any(), v.description('The name of the policy.')),
    ]),
  }),
  v.description('Contains the parameters for DeleteLoadBalancerPolicy.'),
)

export type DeleteLoadBalancerPolicyInputSchema = v.InferOutput<
  typeof DeleteLoadBalancerPolicyInputSchema
>

export const DeregisterEndPointsInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    Instances: v.intersect([
      InstancesSchema,
      v.pipe(v.any(), v.description('The IDs of the instances.')),
    ]),
  }),
  v.description('Contains the parameters for DeregisterInstancesFromLoadBalancer.'),
)

export type DeregisterEndPointsInputSchema = v.InferOutput<typeof DeregisterEndPointsInputSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))

export type PageSizeSchema = v.InferOutput<typeof PageSizeSchema>

export const DescribeAccessPointsInputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerNames: v.intersect([
        LoadBalancerNamesSchema,
        v.pipe(v.any(), v.description('The names of the load balancers.')),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results. (You received this marker from a previous call.)',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with this call (a number from 1 to 400). The default is 400.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the parameters for DescribeLoadBalancers.'),
)

export type DescribeAccessPointsInputSchema = v.InferOutput<typeof DescribeAccessPointsInputSchema>

export const DescribeAccountLimitsInputSchema = v.partial(
  v.object({
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  }),
)

export type DescribeAccountLimitsInputSchema = v.InferOutput<
  typeof DescribeAccountLimitsInputSchema
>

export const DescribeEndPointStateInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    Instances: v.optional(
      v.intersect([InstancesSchema, v.pipe(v.any(), v.description('The IDs of the instances.'))]),
    ),
  }),
  v.description('Contains the parameters for DescribeInstanceHealth.'),
)

export type DescribeEndPointStateInputSchema = v.InferOutput<
  typeof DescribeEndPointStateInputSchema
>

export const DescribeLoadBalancerAttributesInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
  }),
  v.description('Contains the parameters for DescribeLoadBalancerAttributes.'),
)

export type DescribeLoadBalancerAttributesInputSchema = v.InferOutput<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const DescribeLoadBalancerPoliciesInputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerName: v.intersect([
        AccessPointNameSchema,
        v.pipe(v.any(), v.description('The name of the load balancer.')),
      ]),
      PolicyNames: v.intersect([
        PolicyNamesSchema,
        v.pipe(v.any(), v.description('The names of the policies.')),
      ]),
    }),
  ),
  v.description('Contains the parameters for DescribeLoadBalancerPolicies.'),
)

export type DescribeLoadBalancerPoliciesInputSchema = v.InferOutput<
  typeof DescribeLoadBalancerPoliciesInputSchema
>

export const PolicyTypeNamesSchema = v.array(PolicyTypeNameSchema)

export type PolicyTypeNamesSchema = v.InferOutput<typeof PolicyTypeNamesSchema>

export const DescribeLoadBalancerPolicyTypesInputSchema = v.pipe(
  v.partial(
    v.object({
      PolicyTypeNames: v.intersect([
        PolicyTypeNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the policy types. If no names are specified, describes all policy types defined by Elastic Load Balancing.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the parameters for DescribeLoadBalancerPolicyTypes.'),
)

export type DescribeLoadBalancerPolicyTypesInputSchema = v.InferOutput<
  typeof DescribeLoadBalancerPolicyTypesInputSchema
>

export const LoadBalancerNamesMax20Schema = v.pipe(
  v.array(AccessPointNameSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type LoadBalancerNamesMax20Schema = v.InferOutput<typeof LoadBalancerNamesMax20Schema>

export const DescribeTagsInputSchema = v.pipe(
  v.object({
    LoadBalancerNames: v.intersect([
      LoadBalancerNamesMax20Schema,
      v.pipe(v.any(), v.description('The names of the load balancers.')),
    ]),
  }),
  v.description('Contains the parameters for DescribeTags.'),
)

export type DescribeTagsInputSchema = v.InferOutput<typeof DescribeTagsInputSchema>

export const DetachLoadBalancerFromSubnetsInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    Subnets: v.intersect([
      SubnetsSchema,
      v.pipe(v.any(), v.description('The IDs of the subnets.')),
    ]),
  }),
  v.description('Contains the parameters for DetachLoadBalancerFromSubnets.'),
)

export type DetachLoadBalancerFromSubnetsInputSchema = v.InferOutput<
  typeof DetachLoadBalancerFromSubnetsInputSchema
>

export const EndPointPortSchema = v.pipe(v.number(), v.integer())

export type EndPointPortSchema = v.InferOutput<typeof EndPointPortSchema>

export const ModifyLoadBalancerAttributesInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    LoadBalancerAttributes: v.intersect([
      LoadBalancerAttributesSchema,
      v.pipe(v.any(), v.description('The attributes for the load balancer.')),
    ]),
  }),
  v.description('Contains the parameters for ModifyLoadBalancerAttributes.'),
)

export type ModifyLoadBalancerAttributesInputSchema = v.InferOutput<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const RegisterEndPointsInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    Instances: v.intersect([
      InstancesSchema,
      v.pipe(v.any(), v.description('The IDs of the instances.')),
    ]),
  }),
  v.description('Contains the parameters for RegisterInstancesWithLoadBalancer.'),
)

export type RegisterEndPointsInputSchema = v.InferOutput<typeof RegisterEndPointsInputSchema>

export const RemoveAvailabilityZonesInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    AvailabilityZones: v.intersect([
      AvailabilityZonesSchema,
      v.pipe(v.any(), v.description('The Availability Zones.')),
    ]),
  }),
  v.description('Contains the parameters for DisableAvailabilityZonesForLoadBalancer.'),
)

export type RemoveAvailabilityZonesInputSchema = v.InferOutput<
  typeof RemoveAvailabilityZonesInputSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeyOnlySchema), v.minLength(1))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const RemoveTagsInputSchema = v.pipe(
  v.object({
    LoadBalancerNames: v.intersect([
      LoadBalancerNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the load balancer. You can specify a maximum of one load balancer name.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The list of tag keys to remove.')),
    ]),
  }),
  v.description('Contains the parameters for RemoveTags.'),
)

export type RemoveTagsInputSchema = v.InferOutput<typeof RemoveTagsInputSchema>

export const SetLoadBalancerListenerSSLCertificateInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    LoadBalancerPort: v.intersect([
      AccessPointPortSchema,
      v.pipe(v.any(), v.description('The port that uses the specified SSL certificate.')),
    ]),
    SSLCertificateId: v.intersect([
      SSLCertificateIdSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the SSL certificate.')),
    ]),
  }),
  v.description('Contains the parameters for SetLoadBalancerListenerSSLCertificate.'),
)

export type SetLoadBalancerListenerSSLCertificateInputSchema = v.InferOutput<
  typeof SetLoadBalancerListenerSSLCertificateInputSchema
>

export const SetLoadBalancerPoliciesForBackendServerInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    InstancePort: v.intersect([
      EndPointPortSchema,
      v.pipe(v.any(), v.description('The port number associated with the EC2 instance.')),
    ]),
    PolicyNames: v.intersect([
      PolicyNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the policies. If the list is empty, then all current polices are removed from the EC2 instance.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for SetLoadBalancerPoliciesForBackendServer.'),
)

export type SetLoadBalancerPoliciesForBackendServerInputSchema = v.InferOutput<
  typeof SetLoadBalancerPoliciesForBackendServerInputSchema
>

export const SetLoadBalancerPoliciesOfListenerInputSchema = v.pipe(
  v.object({
    LoadBalancerName: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the load balancer.')),
    ]),
    LoadBalancerPort: v.intersect([
      AccessPointPortSchema,
      v.pipe(v.any(), v.description('The external port of the load balancer.')),
    ]),
    PolicyNames: v.intersect([
      PolicyNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the policies. This list must include all policies to be enabled. If you omit a policy that is currently enabled, it is disabled. If the list is empty, all current policies are disabled.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for SetLoadBalancePoliciesOfListener.'),
)

export type SetLoadBalancerPoliciesOfListenerInputSchema = v.InferOutput<
  typeof SetLoadBalancerPoliciesOfListenerInputSchema
>
