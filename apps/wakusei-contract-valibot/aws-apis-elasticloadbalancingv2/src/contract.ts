import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActionSchema,
  AlpnPolicyValueSchema,
  CertificateSchema,
  GrpcCodeSchema,
  HttpCodeSchema,
  ListenerArnSchema,
  LoadBalancerArnSchema,
  LoadBalancerAttributeSchema,
  LoadBalancerNameSchema,
  ResourceArnSchema,
  RuleArnSchema,
  RuleConditionSchema,
  RulePriorityPairSchema,
  SecurityGroupIdSchema,
  SslPolicyNameSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  TagKeySchema,
  TagSchema,
  TargetDescriptionSchema,
  TargetGroupArnSchema,
  TargetGroupAttributeSchema,
  TargetGroupNameSchema,
} from './components'

export const contract = {
  getActionAddListenerCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=AddListenerCertificates',
      description:
        '<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.string(),
        Certificates: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CertificateSchema),
        ),
        Action: v.literal('AddListenerCertificates'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionAddListenerCertificates: oc
    .route({
      method: 'POST',
      path: '/#Action=AddListenerCertificates',
      description:
        '<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('AddListenerCertificates'), Version: v.literal('2015-12-01') }),
    ),
  getActionAddTags: oc
    .route({
      method: 'GET',
      path: '/#Action=AddTags',
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ResourceArnSchema),
        ),
        Tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
          v.minLength(1),
        ),
        Action: v.literal('AddTags'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionAddTags: oc
    .route({
      method: 'POST',
      path: '/#Action=AddTags',
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('AddTags'), Version: v.literal('2015-12-01') })),
  getActionCreateListener: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateListener',
      description:
        '<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(65535),
          ),
        ),
        SslPolicy: v.optional(v.string()),
        Certificates: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CertificateSchema),
          ),
        ),
        DefaultActions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ActionSchema),
        ),
        AlpnPolicy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlpnPolicyValueSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        Action: v.literal('CreateListener'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionCreateListener: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateListener',
      description:
        '<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateListener'), Version: v.literal('2015-12-01') })),
  getActionCreateLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.string(),
        Subnets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetIdSchema),
          ),
        ),
        SubnetMappings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetMappingSchema),
          ),
        ),
        SecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGroupIdSchema),
          ),
        ),
        Scheme: v.optional(v.picklist(['internet-facing', 'internal'])),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        Type: v.optional(v.picklist(['application', 'network', 'gateway'])),
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
        CustomerOwnedIpv4Pool: v.optional(
          v.pipe(v.string(), v.regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/), v.maxCodePoints(256)),
        ),
        Action: v.literal('CreateLoadBalancer'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionCreateLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2015-12-01') })),
  getActionCreateRule: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateRule',
      description:
        '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.string(),
        Conditions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RuleConditionSchema),
        ),
        Priority: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50000),
        ),
        Actions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ActionSchema),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        Action: v.literal('CreateRule'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionCreateRule: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateRule',
      description:
        '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateRule'), Version: v.literal('2015-12-01') })),
  getActionCreateTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.string(),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        ProtocolVersion: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(65535),
          ),
        ),
        VpcId: v.optional(v.string()),
        HealthCheckProtocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        HealthCheckPort: v.optional(v.string()),
        HealthCheckEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        HealthCheckPath: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        HealthCheckIntervalSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 300 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(5),
            v.maxValue(300),
          ),
        ),
        HealthCheckTimeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 120 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(120),
          ),
        ),
        HealthyThresholdCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(10),
          ),
        ),
        UnhealthyThresholdCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(10),
          ),
        ),
        Matcher: v.optional(
          v.pipe(
            v.partial(
              v.object({
                HttpCode: v.intersect([
                  HttpCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                    ),
                  ),
                ]),
                GrpcCode: v.intersect([
                  GrpcCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
            ),
          ),
        ),
        TargetType: v.optional(v.picklist(['instance', 'ip', 'lambda', 'alb'])),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        IpAddressType: v.optional(v.picklist(['ipv4', 'ipv6'])),
        Action: v.literal('CreateTargetGroup'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionCreateTargetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateTargetGroup'), Version: v.literal('2015-12-01') })),
  getActionDeleteListener: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteListener',
      description:
        '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.string(),
        Action: v.literal('DeleteListener'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDeleteListener: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteListener',
      description:
        '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteListener'), Version: v.literal('2015-12-01') })),
  getActionDeleteLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteLoadBalancer',
      description:
        "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Action: v.literal('DeleteLoadBalancer'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDeleteLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteLoadBalancer',
      description:
        "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteLoadBalancer'), Version: v.literal('2015-12-01') })),
  getActionDeleteRule: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteRule',
      description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleArn: v.string(),
        Action: v.literal('DeleteRule'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDeleteRule: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteRule',
      description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteRule'), Version: v.literal('2015-12-01') })),
  getActionDeleteTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteTargetGroup',
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Action: v.literal('DeleteTargetGroup'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDeleteTargetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteTargetGroup',
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteTargetGroup'), Version: v.literal('2015-12-01') })),
  getActionDeregisterTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=DeregisterTargets',
      description:
        'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Targets: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TargetDescriptionSchema),
        ),
        Action: v.literal('DeregisterTargets'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDeregisterTargets: oc
    .route({
      method: 'POST',
      path: '/#Action=DeregisterTargets',
      description:
        'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeregisterTargets'), Version: v.literal('2015-12-01') })),
  getActionDescribeAccountLimits: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>',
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
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeAccountLimits: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeAccountLimits'), Version: v.literal('2015-12-01') }),
    ),
  getActionDescribeListenerCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeListenerCertificates',
      description:
        '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.string(),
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
        Action: v.literal('DescribeListenerCertificates'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeListenerCertificates: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeListenerCertificates',
      description:
        '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeListenerCertificates'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionDescribeListeners: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeListeners',
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.optional(v.string()),
        ListenerArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ListenerArnSchema),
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
        Action: v.literal('DescribeListeners'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeListeners: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeListeners',
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeListeners'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionDescribeLoadBalancerAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancerAttributes',
      description:
        '<p>Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Action: v.literal('DescribeLoadBalancerAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeLoadBalancerAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoadBalancerAttributes',
      description:
        '<p>Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeLoadBalancerAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionDescribeLoadBalancers: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancers',
      description: 'Describes the specified load balancers or all of your load balancers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LoadBalancerArnSchema),
          ),
        ),
        Names: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LoadBalancerNameSchema),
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
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeLoadBalancers: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoadBalancers',
      description: 'Describes the specified load balancers or all of your load balancers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeLoadBalancers'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionDescribeRules: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeRules',
      description:
        'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.optional(v.string()),
        RuleArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RuleArnSchema),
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
        Action: v.literal('DescribeRules'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeRules: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeRules',
      description:
        'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribeRules'), Version: v.literal('2015-12-01') })),
  getActionDescribeSSLPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSSLPolicies',
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Names: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SslPolicyNameSchema),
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
        LoadBalancerType: v.optional(v.picklist(['application', 'network', 'gateway'])),
        Action: v.literal('DescribeSSLPolicies'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeSSLPolicies: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeSSLPolicies',
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeSSLPolicies'), Version: v.literal('2015-12-01') }),
    ),
  getActionDescribeTags: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTags',
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ResourceArnSchema),
        ),
        Action: v.literal('DescribeTags'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeTags: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTags',
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2015-12-01') })),
  getActionDescribeTargetGroupAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTargetGroupAttributes',
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Action: v.literal('DescribeTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeTargetGroupAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTargetGroupAttributes',
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionDescribeTargetGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTargetGroups',
      description:
        'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.optional(v.string()),
        TargetGroupArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TargetGroupArnSchema),
          ),
        ),
        Names: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TargetGroupNameSchema),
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
        Action: v.literal('DescribeTargetGroups'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeTargetGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTargetGroups',
      description:
        'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeTargetGroups'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionDescribeTargetHealth: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTargetHealth',
      description: 'Describes the health of the specified targets or all of your targets.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Targets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TargetDescriptionSchema),
          ),
        ),
        Action: v.literal('DescribeTargetHealth'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionDescribeTargetHealth: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTargetHealth',
      description: 'Describes the health of the specified targets or all of your targets.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeTargetHealth'), Version: v.literal('2015-12-01') }),
    ),
  getActionModifyListener: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyListener',
      description:
        '<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.string(),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(65535),
          ),
        ),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        SslPolicy: v.optional(v.string()),
        Certificates: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CertificateSchema),
          ),
        ),
        DefaultActions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ActionSchema),
          ),
        ),
        AlpnPolicy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlpnPolicyValueSchema),
          ),
        ),
        Action: v.literal('ModifyListener'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionModifyListener: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyListener',
      description:
        '<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ModifyListener'), Version: v.literal('2015-12-01') })),
  getActionModifyLoadBalancerAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyLoadBalancerAttributes',
      description:
        "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Attributes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LoadBalancerAttributeSchema),
          v.maxLength(20),
        ),
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionModifyLoadBalancerAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyLoadBalancerAttributes',
      description:
        "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionModifyRule: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyRule',
      description:
        '<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleArn: v.string(),
        Conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RuleConditionSchema),
          ),
        ),
        Actions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ActionSchema),
          ),
        ),
        Action: v.literal('ModifyRule'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionModifyRule: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyRule',
      description:
        '<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ModifyRule'), Version: v.literal('2015-12-01') })),
  getActionModifyTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyTargetGroup',
      description:
        'Modifies the health checks used when evaluating the health state of the targets in the specified target group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        HealthCheckProtocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        HealthCheckPort: v.optional(v.string()),
        HealthCheckPath: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        HealthCheckEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        HealthCheckIntervalSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 300 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(5),
            v.maxValue(300),
          ),
        ),
        HealthCheckTimeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 120 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(120),
          ),
        ),
        HealthyThresholdCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(10),
          ),
        ),
        UnhealthyThresholdCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(10),
          ),
        ),
        Matcher: v.optional(
          v.pipe(
            v.partial(
              v.object({
                HttpCode: v.intersect([
                  HttpCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                    ),
                  ),
                ]),
                GrpcCode: v.intersect([
                  GrpcCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
            ),
          ),
        ),
        Action: v.literal('ModifyTargetGroup'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionModifyTargetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyTargetGroup',
      description:
        'Modifies the health checks used when evaluating the health state of the targets in the specified target group.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ModifyTargetGroup'), Version: v.literal('2015-12-01') })),
  getActionModifyTargetGroupAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyTargetGroupAttributes',
      description: 'Modifies the specified attributes of the specified target group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Attributes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TargetGroupAttributeSchema),
        ),
        Action: v.literal('ModifyTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionModifyTargetGroupAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyTargetGroupAttributes',
      description: 'Modifies the specified attributes of the specified target group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ModifyTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionRegisterTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterTargets',
      description:
        '<p>Registers the specified targets with the specified target group.</p> <p>If the target is an EC2 instance, it must be in the <code>running</code> state when you register it.</p> <p>By default, the load balancer routes requests to registered targets using the protocol and port for the target group. Alternatively, you can override the port for a target when you register it. You can register each EC2 instance or IP address with the same target group multiple times using different ports.</p> <p>With a Network Load Balancer, you cannot register instances by instance ID if they have the following instance types: C1, CC1, CC2, CG1, CG2, CR1, CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1. You can register instances of these types by IP address.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Targets: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TargetDescriptionSchema),
        ),
        Action: v.literal('RegisterTargets'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionRegisterTargets: oc
    .route({
      method: 'POST',
      path: '/#Action=RegisterTargets',
      description:
        '<p>Registers the specified targets with the specified target group.</p> <p>If the target is an EC2 instance, it must be in the <code>running</code> state when you register it.</p> <p>By default, the load balancer routes requests to registered targets using the protocol and port for the target group. Alternatively, you can override the port for a target when you register it. You can register each EC2 instance or IP address with the same target group multiple times using different ports.</p> <p>With a Network Load Balancer, you cannot register instances by instance ID if they have the following instance types: C1, CC1, CC2, CG1, CG2, CR1, CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1. You can register instances of these types by IP address.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RegisterTargets'), Version: v.literal('2015-12-01') })),
  getActionRemoveListenerCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveListenerCertificates',
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ListenerArn: v.string(),
        Certificates: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CertificateSchema),
        ),
        Action: v.literal('RemoveListenerCertificates'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionRemoveListenerCertificates: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveListenerCertificates',
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('RemoveListenerCertificates'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  getActionRemoveTags: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ResourceArnSchema),
        ),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
        Action: v.literal('RemoveTags'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionRemoveTags: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2015-12-01') })),
  getActionSetIpAddressType: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIpAddressType',
      description:
        'Sets the type of IP addresses used by the subnets of the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        IpAddressType: v.picklist(['ipv4', 'dualstack']),
        Action: v.literal('SetIpAddressType'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionSetIpAddressType: oc
    .route({
      method: 'POST',
      path: '/#Action=SetIpAddressType',
      description:
        'Sets the type of IP addresses used by the subnets of the specified load balancer.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetIpAddressType'), Version: v.literal('2015-12-01') })),
  getActionSetRulePriorities: oc
    .route({
      method: 'GET',
      path: '/#Action=SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RulePriorities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RulePriorityPairSchema),
        ),
        Action: v.literal('SetRulePriorities'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionSetRulePriorities: oc
    .route({
      method: 'POST',
      path: '/#Action=SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetRulePriorities'), Version: v.literal('2015-12-01') })),
  getActionSetSecurityGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=SetSecurityGroups',
      description:
        "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        SecurityGroups: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SecurityGroupIdSchema),
        ),
        Action: v.literal('SetSecurityGroups'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionSetSecurityGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=SetSecurityGroups',
      description:
        "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetSecurityGroups'), Version: v.literal('2015-12-01') })),
  getActionSetSubnets: oc
    .route({
      method: 'GET',
      path: '/#Action=SetSubnets',
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Subnets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetIdSchema),
          ),
        ),
        SubnetMappings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetMappingSchema),
          ),
        ),
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
        Action: v.literal('SetSubnets'),
        Version: v.literal('2015-12-01'),
      }),
    ),
  postActionSetSubnets: oc
    .route({
      method: 'POST',
      path: '/#Action=SetSubnets',
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetSubnets'), Version: v.literal('2015-12-01') })),
}
