import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        ListenerArn: type('string'),
        Certificates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CertificateSchema).array(),
        ),
        Action: type("'AddListenerCertificates'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'AddListenerCertificates'"), Version: type("'2015-12-01'") })),
  getActionAddTags: oc
    .route({
      method: 'GET',
      path: '/#Action=AddTags',
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceArnSchema).array(),
        ),
        Tags: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: type("'AddTags'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'AddTags'"), Version: type("'2015-12-01'") })),
  getActionCreateListener: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateListener',
      description:
        '<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        LoadBalancerArn: type('string'),
        'Protocol?': type("'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'"),
        'Port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 65535'),
        'SslPolicy?': type('string'),
        'Certificates?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CertificateSchema).array(),
        ),
        DefaultActions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ActionSchema).array(),
        ),
        'AlpnPolicy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlpnPolicyValueSchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: type("'CreateListener'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'CreateListener'"), Version: type("'2015-12-01'") })),
  getActionCreateLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string'),
        'Subnets?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubnetIdSchema).array(),
        ),
        'SubnetMappings?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubnetMappingSchema).array(),
        ),
        'SecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SecurityGroupIdSchema).array(),
        ),
        'Scheme?': type("'internet-facing' | 'internal'"),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        'Type?': type("'application' | 'network' | 'gateway'"),
        'IpAddressType?': type("'ipv4' | 'dualstack'"),
        'CustomerOwnedIpv4Pool?': type('string')
          .and(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        Action: type("'CreateLoadBalancer'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'CreateLoadBalancer'"), Version: type("'2015-12-01'") })),
  getActionCreateRule: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateRule',
      description:
        '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ListenerArn: type('string'),
        Conditions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RuleConditionSchema).array(),
        ),
        Priority: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        Actions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ActionSchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: type("'CreateRule'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'CreateRule'"), Version: type("'2015-12-01'") })),
  getActionCreateTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string'),
        'Protocol?': type("'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'"),
        'ProtocolVersion?': type('string'),
        'Port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 65535'),
        'VpcId?': type('string'),
        'HealthCheckProtocol?': type(
          "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
        ),
        'HealthCheckPort?': type('string'),
        'HealthCheckEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'HealthCheckPath?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'HealthCheckIntervalSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5 & number.integer <= 300'),
        'HealthCheckTimeoutSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 120'),
        'HealthyThresholdCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 10'),
        'UnhealthyThresholdCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 10'),
        'Matcher?': type({
          'HttpCode?': type(HttpCodeSchema).and(
            type('unknown').describe(
              '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
            ),
          ),
          'GrpcCode?': type(GrpcCodeSchema).and(
            type('unknown').describe(
              'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
            ),
          ),
        }).describe(
          'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        ),
        'TargetType?': type("'instance' | 'ip' | 'lambda' | 'alb'"),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        'IpAddressType?': type("'ipv4' | 'ipv6'"),
        Action: type("'CreateTargetGroup'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'CreateTargetGroup'"), Version: type("'2015-12-01'") })),
  getActionDeleteListener: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteListener',
      description:
        '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ListenerArn: type('string'),
        Action: type("'DeleteListener'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DeleteListener'"), Version: type("'2015-12-01'") })),
  getActionDeleteLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteLoadBalancer',
      description:
        "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        LoadBalancerArn: type('string'),
        Action: type("'DeleteLoadBalancer'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DeleteLoadBalancer'"), Version: type("'2015-12-01'") })),
  getActionDeleteRule: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteRule',
      description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        RuleArn: type('string'),
        Action: type("'DeleteRule'"),
        Version: type("'2015-12-01'"),
      }),
    ),
  postActionDeleteRule: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteRule',
      description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteRule'"), Version: type("'2015-12-01'") })),
  getActionDeleteTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteTargetGroup',
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetGroupArn: type('string'),
        Action: type("'DeleteTargetGroup'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DeleteTargetGroup'"), Version: type("'2015-12-01'") })),
  getActionDeregisterTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=DeregisterTargets',
      description:
        'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetGroupArn: type('string'),
        Targets: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetDescriptionSchema).array(),
        ),
        Action: type("'DeregisterTargets'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DeregisterTargets'"), Version: type("'2015-12-01'") })),
  getActionDescribeAccountLimits: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        Action: type("'DescribeAccountLimits'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DescribeAccountLimits'"), Version: type("'2015-12-01'") })),
  getActionDescribeListenerCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeListenerCertificates',
      description:
        '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ListenerArn: type('string'),
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        Action: type("'DescribeListenerCertificates'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DescribeListenerCertificates'"), Version: type("'2015-12-01'") })),
  getActionDescribeListeners: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeListeners',
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      successDescription: 'Success',
    })
    .input(
      type({
        'LoadBalancerArn?': type('string'),
        'ListenerArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ListenerArnSchema).array(),
        ),
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        Action: type("'DescribeListeners'"),
        Version: type("'2015-12-01'"),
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
      type({
        'Marker?': type('string'),
        Action: type("'DescribeListeners'"),
        Version: type("'2015-12-01'"),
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
      type({
        LoadBalancerArn: type('string'),
        Action: type("'DescribeLoadBalancerAttributes'"),
        Version: type("'2015-12-01'"),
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
      type({ Action: type("'DescribeLoadBalancerAttributes'"), Version: type("'2015-12-01'") }),
    ),
  getActionDescribeLoadBalancers: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoadBalancers',
      description: 'Describes the specified load balancers or all of your load balancers.',
      successDescription: 'Success',
    })
    .input(
      type({
        'LoadBalancerArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LoadBalancerArnSchema).array(),
        ),
        'Names?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LoadBalancerNameSchema).array(),
        ),
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        Action: type("'DescribeLoadBalancers'"),
        Version: type("'2015-12-01'"),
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
      type({
        'Marker?': type('string'),
        Action: type("'DescribeLoadBalancers'"),
        Version: type("'2015-12-01'"),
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
      type({
        'ListenerArn?': type('string'),
        'RuleArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RuleArnSchema).array(),
        ),
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        Action: type("'DescribeRules'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DescribeRules'"), Version: type("'2015-12-01'") })),
  getActionDescribeSSLPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSSLPolicies',
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Names?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SslPolicyNameSchema).array(),
        ),
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        'LoadBalancerType?': type("'application' | 'network' | 'gateway'"),
        Action: type("'DescribeSSLPolicies'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DescribeSSLPolicies'"), Version: type("'2015-12-01'") })),
  getActionDescribeTags: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTags',
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceArnSchema).array(),
        ),
        Action: type("'DescribeTags'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'DescribeTags'"), Version: type("'2015-12-01'") })),
  getActionDescribeTargetGroupAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTargetGroupAttributes',
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetGroupArn: type('string'),
        Action: type("'DescribeTargetGroupAttributes'"),
        Version: type("'2015-12-01'"),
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
      type({ Action: type("'DescribeTargetGroupAttributes'"), Version: type("'2015-12-01'") }),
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
      type({
        'LoadBalancerArn?': type('string'),
        'TargetGroupArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetGroupArnSchema).array(),
        ),
        'Names?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetGroupNameSchema).array(),
        ),
        'Marker?': type('string'),
        'PageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        Action: type("'DescribeTargetGroups'"),
        Version: type("'2015-12-01'"),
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
      type({
        'Marker?': type('string'),
        Action: type("'DescribeTargetGroups'"),
        Version: type("'2015-12-01'"),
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
      type({
        TargetGroupArn: type('string'),
        'Targets?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetDescriptionSchema).array(),
        ),
        Action: type("'DescribeTargetHealth'"),
        Version: type("'2015-12-01'"),
      }),
    ),
  postActionDescribeTargetHealth: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTargetHealth',
      description: 'Describes the health of the specified targets or all of your targets.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribeTargetHealth'"), Version: type("'2015-12-01'") })),
  getActionModifyListener: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyListener',
      description:
        '<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ListenerArn: type('string'),
        'Port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 65535'),
        'Protocol?': type("'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'"),
        'SslPolicy?': type('string'),
        'Certificates?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CertificateSchema).array(),
        ),
        'DefaultActions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ActionSchema).array(),
        ),
        'AlpnPolicy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlpnPolicyValueSchema).array(),
        ),
        Action: type("'ModifyListener'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'ModifyListener'"), Version: type("'2015-12-01'") })),
  getActionModifyLoadBalancerAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyLoadBalancerAttributes',
      description:
        "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        LoadBalancerArn: type('string'),
        Attributes: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LoadBalancerAttributeSchema).array()).and(type('unknown[] <= 20')),
        ),
        Action: type("'ModifyLoadBalancerAttributes'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'ModifyLoadBalancerAttributes'"), Version: type("'2015-12-01'") })),
  getActionModifyRule: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyRule',
      description:
        '<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        RuleArn: type('string'),
        'Conditions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RuleConditionSchema).array(),
        ),
        'Actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ActionSchema).array(),
        ),
        Action: type("'ModifyRule'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'ModifyRule'"), Version: type("'2015-12-01'") })),
  getActionModifyTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyTargetGroup',
      description:
        'Modifies the health checks used when evaluating the health state of the targets in the specified target group.',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetGroupArn: type('string'),
        'HealthCheckProtocol?': type(
          "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
        ),
        'HealthCheckPort?': type('string'),
        'HealthCheckPath?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'HealthCheckEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'HealthCheckIntervalSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5 & number.integer <= 300'),
        'HealthCheckTimeoutSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 120'),
        'HealthyThresholdCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 10'),
        'UnhealthyThresholdCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 10'),
        'Matcher?': type({
          'HttpCode?': type(HttpCodeSchema).and(
            type('unknown').describe(
              '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
            ),
          ),
          'GrpcCode?': type(GrpcCodeSchema).and(
            type('unknown').describe(
              'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
            ),
          ),
        }).describe(
          'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        ),
        Action: type("'ModifyTargetGroup'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'ModifyTargetGroup'"), Version: type("'2015-12-01'") })),
  getActionModifyTargetGroupAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyTargetGroupAttributes',
      description: 'Modifies the specified attributes of the specified target group.',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetGroupArn: type('string'),
        Attributes: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetGroupAttributeSchema).array(),
        ),
        Action: type("'ModifyTargetGroupAttributes'"),
        Version: type("'2015-12-01'"),
      }),
    ),
  postActionModifyTargetGroupAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyTargetGroupAttributes',
      description: 'Modifies the specified attributes of the specified target group.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyTargetGroupAttributes'"), Version: type("'2015-12-01'") })),
  getActionRegisterTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterTargets',
      description:
        '<p>Registers the specified targets with the specified target group.</p> <p>If the target is an EC2 instance, it must be in the <code>running</code> state when you register it.</p> <p>By default, the load balancer routes requests to registered targets using the protocol and port for the target group. Alternatively, you can override the port for a target when you register it. You can register each EC2 instance or IP address with the same target group multiple times using different ports.</p> <p>With a Network Load Balancer, you cannot register instances by instance ID if they have the following instance types: C1, CC1, CC2, CG1, CG2, CR1, CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1. You can register instances of these types by IP address.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetGroupArn: type('string'),
        Targets: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetDescriptionSchema).array(),
        ),
        Action: type("'RegisterTargets'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'RegisterTargets'"), Version: type("'2015-12-01'") })),
  getActionRemoveListenerCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveListenerCertificates',
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      successDescription: 'Success',
    })
    .input(
      type({
        ListenerArn: type('string'),
        Certificates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CertificateSchema).array(),
        ),
        Action: type("'RemoveListenerCertificates'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'RemoveListenerCertificates'"), Version: type("'2015-12-01'") })),
  getActionRemoveTags: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceArnSchema).array(),
        ),
        TagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
        ),
        Action: type("'RemoveTags'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'RemoveTags'"), Version: type("'2015-12-01'") })),
  getActionSetIpAddressType: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIpAddressType',
      description:
        'Sets the type of IP addresses used by the subnets of the specified load balancer.',
      successDescription: 'Success',
    })
    .input(
      type({
        LoadBalancerArn: type('string'),
        IpAddressType: type("'ipv4' | 'dualstack'"),
        Action: type("'SetIpAddressType'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'SetIpAddressType'"), Version: type("'2015-12-01'") })),
  getActionSetRulePriorities: oc
    .route({
      method: 'GET',
      path: '/#Action=SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        RulePriorities: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RulePriorityPairSchema).array(),
        ),
        Action: type("'SetRulePriorities'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'SetRulePriorities'"), Version: type("'2015-12-01'") })),
  getActionSetSecurityGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=SetSecurityGroups',
      description:
        "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        LoadBalancerArn: type('string'),
        SecurityGroups: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SecurityGroupIdSchema).array(),
        ),
        Action: type("'SetSecurityGroups'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'SetSecurityGroups'"), Version: type("'2015-12-01'") })),
  getActionSetSubnets: oc
    .route({
      method: 'GET',
      path: '/#Action=SetSubnets',
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        LoadBalancerArn: type('string'),
        'Subnets?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubnetIdSchema).array(),
        ),
        'SubnetMappings?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubnetMappingSchema).array(),
        ),
        'IpAddressType?': type("'ipv4' | 'dualstack'"),
        Action: type("'SetSubnets'"),
        Version: type("'2015-12-01'"),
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
    .input(type({ Action: type("'SetSubnets'"), Version: type("'2015-12-01'") })),
}
