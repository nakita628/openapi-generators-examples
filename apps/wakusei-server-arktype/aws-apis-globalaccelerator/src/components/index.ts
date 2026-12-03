import { type } from 'arktype'

export const GenericStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GenericStringSchema = typeof GenericStringSchema.infer

export const CustomRoutingEndpointDescriptionSchema = type({
  'EndpointId?': type(GenericStringSchema).and(
    type('unknown').describe(
      'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
    ),
  ),
}).describe(
  'A complex type for an endpoint for a custom routing accelerator. Each endpoint group can include one or more endpoints, which are virtual private cloud (VPC) subnets.',
)

export type CustomRoutingEndpointDescriptionSchema =
  typeof CustomRoutingEndpointDescriptionSchema.infer

export const CustomRoutingEndpointDescriptionsSchema = type(
  CustomRoutingEndpointDescriptionSchema,
).array()

export type CustomRoutingEndpointDescriptionsSchema =
  typeof CustomRoutingEndpointDescriptionsSchema.infer

export const AddCustomRoutingEndpointsResponseSchema = type({
  'EndpointDescriptions?': type(CustomRoutingEndpointDescriptionsSchema).and(
    type('unknown').describe('The endpoint objects added to the custom routing accelerator.'),
  ),
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
    ),
  ),
})

export type AddCustomRoutingEndpointsResponseSchema =
  typeof AddCustomRoutingEndpointsResponseSchema.infer

export const CustomRoutingEndpointConfigurationSchema = type({
  'EndpointId?': type(GenericStringSchema).and(
    type('unknown').describe(
      'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
    ),
  ),
}).describe(
  'The list of endpoint objects. For custom routing, this is a list of virtual private cloud (VPC) subnet IDs.',
)

export type CustomRoutingEndpointConfigurationSchema =
  typeof CustomRoutingEndpointConfigurationSchema.infer

export const CustomRoutingEndpointConfigurationsSchema = type(
  type(CustomRoutingEndpointConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type CustomRoutingEndpointConfigurationsSchema =
  typeof CustomRoutingEndpointConfigurationsSchema.infer

export const AddCustomRoutingEndpointsRequestSchema = type({
  EndpointConfigurations: type(CustomRoutingEndpointConfigurationsSchema).and(
    type('unknown').describe(
      'The list of endpoint objects to add to a custom routing accelerator.',
    ),
  ),
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
    ),
  ),
})

export type AddCustomRoutingEndpointsRequestSchema =
  typeof AddCustomRoutingEndpointsRequestSchema.infer

export const EndpointAlreadyExistsExceptionSchema = type('unknown')

export type EndpointAlreadyExistsExceptionSchema = typeof EndpointAlreadyExistsExceptionSchema.infer

export const EndpointGroupNotFoundExceptionSchema = type('unknown')

export type EndpointGroupNotFoundExceptionSchema = typeof EndpointGroupNotFoundExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown')

export type InternalServiceErrorExceptionSchema = typeof InternalServiceErrorExceptionSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentExceptionSchema = typeof InvalidArgumentExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const EndpointWeightSchema = type('number.integer >= 0 & number.integer <= 255')

export type EndpointWeightSchema = typeof EndpointWeightSchema.infer

export const HealthStateSchema = type("'INITIAL' | 'HEALTHY' | 'UNHEALTHY'")

export type HealthStateSchema = typeof HealthStateSchema.infer

export const GenericBooleanSchema = type('boolean')

export type GenericBooleanSchema = typeof GenericBooleanSchema.infer

export const EndpointDescriptionSchema = type({
  'EndpointId?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
    ),
  ),
  'Weight?': type(EndpointWeightSchema).and(
    type('unknown').describe(
      'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>. ',
    ),
  ),
  'HealthState?': type(HealthStateSchema).and(
    type('unknown').describe('The health status of the endpoint.'),
  ),
  'HealthReason?': type(GenericStringSchema).and(
    type('unknown').describe('Returns a null result.'),
  ),
  'ClientIPPreservationEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'A complex type for an endpoint. Each endpoint group can include one or more endpoints, such as load balancers.',
)

export type EndpointDescriptionSchema = typeof EndpointDescriptionSchema.infer

export const EndpointDescriptionsSchema = type(EndpointDescriptionSchema).array()

export type EndpointDescriptionsSchema = typeof EndpointDescriptionsSchema.infer

export const AddEndpointsResponseSchema = type({
  'EndpointDescriptions?': type(EndpointDescriptionsSchema).and(
    type('unknown').describe('The list of endpoint objects.'),
  ),
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
})

export type AddEndpointsResponseSchema = typeof AddEndpointsResponseSchema.infer

export const EndpointConfigurationSchema = type({
  'EndpointId?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. A resource must be valid and active when you add it as an endpoint.</p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
    ),
  ),
  'Weight?': type(EndpointWeightSchema).and(
    type('unknown').describe(
      'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>.',
    ),
  ),
  'ClientIPPreservationEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'A complex type for endpoints. A resource must be valid and active when you add it as an endpoint.',
)

export type EndpointConfigurationSchema = typeof EndpointConfigurationSchema.infer

export const EndpointConfigurationsSchema = type(type(EndpointConfigurationSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type EndpointConfigurationsSchema = typeof EndpointConfigurationsSchema.infer

export const AddEndpointsRequestSchema = type({
  EndpointConfigurations: type(EndpointConfigurationsSchema).and(
    type('unknown').describe('The list of endpoint objects.'),
  ),
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
})

export type AddEndpointsRequestSchema = typeof AddEndpointsRequestSchema.infer

export const TransactionInProgressExceptionSchema = type('unknown')

export type TransactionInProgressExceptionSchema = typeof TransactionInProgressExceptionSchema.infer

export const ByoipCidrStateSchema = type(
  "'PENDING_PROVISIONING' | 'READY' | 'PENDING_ADVERTISING' | 'ADVERTISING' | 'PENDING_WITHDRAWING' | 'PENDING_DEPROVISIONING' | 'DEPROVISIONED' | 'FAILED_PROVISION' | 'FAILED_ADVERTISING' | 'FAILED_WITHDRAW' | 'FAILED_DEPROVISION'",
)

export type ByoipCidrStateSchema = typeof ByoipCidrStateSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const ByoipCidrEventSchema = type({
  'Message?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A string that contains an <code>Event</code> message describing changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp for when you make a status change for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
    ),
  ),
}).describe(
  'A complex type that contains a <code>Message</code> and a <code>Timestamp</code> value for changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
)

export type ByoipCidrEventSchema = typeof ByoipCidrEventSchema.infer

export const ByoipCidrEventsSchema = type(ByoipCidrEventSchema).array()

export type ByoipCidrEventsSchema = typeof ByoipCidrEventsSchema.infer

export const ByoipCidrSchema = type({
  'Cidr?': type(GenericStringSchema).and(
    type('unknown').describe('The address range, in CIDR notation.'),
  ),
  'State?': type(ByoipCidrStateSchema).and(
    type('unknown').describe('The state of the address pool.'),
  ),
  'Events?': type(ByoipCidrEventsSchema).and(
    type('unknown').describe(
      'A history of status changes for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
    ),
  ),
}).describe(
  '<p>Information about an IP address range that is provisioned for use with your Amazon Web Services resources through bring your own IP address (BYOIP).</p> <p>The following describes each BYOIP <code>State</code> that your IP address range can be in.</p> <ul> <li> <p> <b>PENDING_PROVISIONING</b> — You’ve submitted a request to provision an IP address range but it is not yet provisioned with Global Accelerator.</p> </li> <li> <p> <b>READY</b> — The address range is provisioned with Global Accelerator and can be advertised.</p> </li> <li> <p> <b>PENDING_ADVERTISING</b> — You’ve submitted a request for Global Accelerator to advertise an address range but it is not yet being advertised.</p> </li> <li> <p> <b>ADVERTISING</b> — The address range is being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_WITHDRAWING</b> — You’ve submitted a request to withdraw an address range from being advertised but it is still being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_DEPROVISIONING</b> — You’ve submitted a request to deprovision an address range from Global Accelerator but it is still provisioned.</p> </li> <li> <p> <b>DEPROVISIONED</b> — The address range is deprovisioned from Global Accelerator.</p> </li> <li> <p> <b>FAILED_PROVISION </b> — The request to provision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_ADVERTISING</b> — The request for Global Accelerator to advertise the address range was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_WITHDRAW</b> — The request to withdraw the address range from advertising by Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_DEPROVISION </b> — The request to deprovision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> </ul>',
)

export type ByoipCidrSchema = typeof ByoipCidrSchema.infer

export const AdvertiseByoipCidrResponseSchema = type({
  'ByoipCidr?': type(ByoipCidrSchema).and(
    type('unknown').describe('Information about the address range.'),
  ),
})

export type AdvertiseByoipCidrResponseSchema = typeof AdvertiseByoipCidrResponseSchema.infer

export const AdvertiseByoipCidrRequestSchema = type({
  Cidr: type(GenericStringSchema).and(
    type('unknown').describe(
      "The address range, in CIDR notation. This must be the exact range that you provisioned. You can't advertise only a portion of the provisioned range.",
    ),
  ),
})

export type AdvertiseByoipCidrRequestSchema = typeof AdvertiseByoipCidrRequestSchema.infer

export const ByoipCidrNotFoundExceptionSchema = type('unknown')

export type ByoipCidrNotFoundExceptionSchema = typeof ByoipCidrNotFoundExceptionSchema.infer

export const IncorrectCidrStateExceptionSchema = type('unknown')

export type IncorrectCidrStateExceptionSchema = typeof IncorrectCidrStateExceptionSchema.infer

export const IpAddressSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'),
)

export type IpAddressSchema = typeof IpAddressSchema.infer

export const DestinationAddressesSchema = type(type(IpAddressSchema).array()).and(
  type('unknown[] <= 100'),
)

export type DestinationAddressesSchema = typeof DestinationAddressesSchema.infer

export const PortNumberSchema = type('number.integer >= 1 & number.integer <= 65535')

export type PortNumberSchema = typeof PortNumberSchema.infer

export const DestinationPortsSchema = type(type(PortNumberSchema).array()).and(
  type('unknown[] <= 100'),
)

export type DestinationPortsSchema = typeof DestinationPortsSchema.infer

export const AllowCustomRoutingTrafficRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  EndpointId: type(GenericStringSchema).and(
    type('unknown').describe(
      'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
    ),
  ),
  'DestinationAddresses?': type(DestinationAddressesSchema).and(
    type('unknown').describe(
      '<p>A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to allow to receive traffic. The IP addresses must be a subset of the IP addresses that you specified for the endpoint group.</p> <p> <code>DestinationAddresses</code> is required if <code>AllowAllTrafficToEndpoint</code> is <code>FALSE</code> or is not specified.</p>',
    ),
  ),
  'DestinationPorts?': type(DestinationPortsSchema).and(
    type('unknown').describe(
      'A list of specific Amazon EC2 instance ports (destination ports) that you want to allow to receive traffic.',
    ),
  ),
  'AllowAllTrafficToEndpoint?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint can receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>all</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that are allowed to receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
    ),
  ),
})

export type AllowCustomRoutingTrafficRequestSchema =
  typeof AllowCustomRoutingTrafficRequestSchema.infer

export const IpAddressTypeSchema = type("'IPV4' | 'DUAL_STACK'")

export type IpAddressTypeSchema = typeof IpAddressTypeSchema.infer

export const IpAddressesSchema = type(type(IpAddressSchema).array()).and(
  type('0 <= unknown[] <= 2'),
)

export type IpAddressesSchema = typeof IpAddressesSchema.infer

export const IpAddressFamilySchema = type("'IPv4' | 'IPv6'")

export type IpAddressFamilySchema = typeof IpAddressFamilySchema.infer

export const IpSetSchema = type({
  'IpFamily?': type(GenericStringSchema).and(
    type('unknown').describe(
      'IpFamily is deprecated and has been replaced by IpAddressFamily.IpFamily has been replaced by IpAddressFamily',
    ),
  ),
  'IpAddresses?': type(IpAddressesSchema).and(
    type('unknown').describe(
      'The array of IP addresses in the IP address set. An IP address set can have a maximum of two IP addresses.',
    ),
  ),
  'IpAddressFamily?': type(IpAddressFamilySchema).and(
    type('unknown').describe('The types of IP addresses included in this IP set. '),
  ),
}).describe('A complex type for the set of IP addresses for an accelerator.')

export type IpSetSchema = typeof IpSetSchema.infer

export const IpSetsSchema = type(IpSetSchema).array()

export type IpSetsSchema = typeof IpSetsSchema.infer

export const AcceleratorStatusSchema = type("'DEPLOYED' | 'IN_PROGRESS'")

export type AcceleratorStatusSchema = typeof AcceleratorStatusSchema.infer

export const AcceleratorEventSchema = type({
  'Message?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A string that contains an <code>Event</code> message describing changes or errors when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp for when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
    ),
  ),
}).describe(
  'A complex type that contains a <code>Timestamp</code> value and <code>Message</code> for changes that you make to an accelerator in Global Accelerator. Messages stored here provide progress or error information when you update an accelerator from IPv4 to dual-stack, or from dual-stack to IPv4. Global Accelerator stores a maximum of ten event messages. ',
)

export type AcceleratorEventSchema = typeof AcceleratorEventSchema.infer

export const AcceleratorEventsSchema = type(AcceleratorEventSchema).array()

export type AcceleratorEventsSchema = typeof AcceleratorEventsSchema.infer

export const AcceleratorSchema = type({
  'AcceleratorArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the accelerator.'),
  ),
  'Name?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
    ),
  ),
  'Enabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
    ),
  ),
  'IpSets?': type(IpSetsSchema).and(
    type('unknown').describe(
      'The static IP addresses that Global Accelerator associates with the accelerator.',
    ),
  ),
  'DnsName?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses.</p> <p>The naming convention for the DNS name for an accelerator is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'Status?': type(AcceleratorStatusSchema).and(
    type('unknown').describe('Describes the deployment status of the accelerator.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the accelerator was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the accelerator was last modified.'),
  ),
  'DualStackDnsName?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to a dual-stack accelerator\'s four static IP addresses: two IPv4 addresses and two IPv6 addresses.</p> <p>The naming convention for the dual-stack DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .dualstack.awsglobalaccelerator.com. For example: a1234567890abcdef.dualstack.awsglobalaccelerator.com.</p> <p>Note: Global Accelerator also assigns a default DNS name, <code>DnsName</code>, to your accelerator that points just to the static IPv4 addresses. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-accelerators.html#about-accelerators.dns-addressing"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'Events?': type(AcceleratorEventsSchema).and(
    type('unknown').describe(
      'A history of changes that you make to an accelerator in Global Accelerator.',
    ),
  ),
}).describe(
  'An accelerator is a complex type that includes one or more listeners that process inbound connections and then direct traffic to one or more endpoint groups, each of which includes endpoints, such as load balancers.',
)

export type AcceleratorSchema = typeof AcceleratorSchema.infer

export const CreateAcceleratorResponseSchema = type({
  'Accelerator?': type(AcceleratorSchema).and(
    type('unknown').describe(
      'The accelerator that is created by specifying a listener and the supported IP address types.',
    ),
  ),
})

export type CreateAcceleratorResponseSchema = typeof CreateAcceleratorResponseSchema.infer

export const IdempotencyTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type IdempotencyTokenSchema = typeof IdempotencyTokenSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe('A string that contains a <code>Tag</code> key.'),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe('A string that contains a <code>Tag</code> value.'),
  ),
}).describe('A complex type that contains a <code>Tag</code> key and <code>Tag</code> value.')

export type TagSchema = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array()

export type TagsSchema = typeof TagsSchema.infer

export const CreateAcceleratorRequestSchema = type({
  Name: type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
    ),
  ),
  'IpAddresses?': type(IpAddressesSchema).and(
    type('unknown').describe(
      "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
    ),
  ),
  'Enabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of an accelerator.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateAcceleratorRequestSchema = typeof CreateAcceleratorRequestSchema.infer

export const CustomRoutingAcceleratorStatusSchema = type("'DEPLOYED' | 'IN_PROGRESS'")

export type CustomRoutingAcceleratorStatusSchema = typeof CustomRoutingAcceleratorStatusSchema.infer

export const CustomRoutingAcceleratorSchema = type({
  'AcceleratorArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom routing accelerator.'),
  ),
  'Name?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
    ),
  ),
  'Enabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
    ),
  ),
  'IpSets?': type(IpSetsSchema).and(
    type('unknown').describe(
      'The static IP addresses that Global Accelerator associates with the accelerator.',
    ),
  ),
  'DnsName?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses. </p> <p>The naming convention for the DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'Status?': type(CustomRoutingAcceleratorStatusSchema).and(
    type('unknown').describe('Describes the deployment status of the accelerator.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the accelerator was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the accelerator was last modified.'),
  ),
}).describe('Attributes of a custom routing accelerator.')

export type CustomRoutingAcceleratorSchema = typeof CustomRoutingAcceleratorSchema.infer

export const CreateCustomRoutingAcceleratorResponseSchema = type({
  'Accelerator?': type(CustomRoutingAcceleratorSchema).and(
    type('unknown').describe('The accelerator that is created.'),
  ),
})

export type CreateCustomRoutingAcceleratorResponseSchema =
  typeof CreateCustomRoutingAcceleratorResponseSchema.infer

export const CreateCustomRoutingAcceleratorRequestSchema = type({
  Name: type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of a custom routing accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
    ),
  ),
  'IpAddresses?': type(IpAddressesSchema).and(
    type('unknown').describe(
      "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
    ),
  ),
  'Enabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateCustomRoutingAcceleratorRequestSchema =
  typeof CreateCustomRoutingAcceleratorRequestSchema.infer

export const ProtocolSchema = type("'TCP' | 'UDP'")

export type ProtocolSchema = typeof ProtocolSchema.infer

export const ProtocolsSchema = type(ProtocolSchema).array()

export type ProtocolsSchema = typeof ProtocolsSchema.infer

export const CustomRoutingDestinationDescriptionSchema = type({
  'FromPort?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
    ),
  ),
  'ToPort?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
    ),
  ),
  'Protocols?': type(ProtocolsSchema).and(
    type('unknown').describe(
      'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
    ),
  ),
}).describe(
  'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
)

export type CustomRoutingDestinationDescriptionSchema =
  typeof CustomRoutingDestinationDescriptionSchema.infer

export const CustomRoutingDestinationDescriptionsSchema = type(
  CustomRoutingDestinationDescriptionSchema,
).array()

export type CustomRoutingDestinationDescriptionsSchema =
  typeof CustomRoutingDestinationDescriptionsSchema.infer

export const CustomRoutingEndpointGroupSchema = type({
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  'EndpointGroupRegion?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the endpoint group is located.'),
  ),
  'DestinationDescriptions?': type(CustomRoutingDestinationDescriptionsSchema).and(
    type('unknown').describe(
      'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
    ),
  ),
  'EndpointDescriptions?': type(CustomRoutingEndpointDescriptionsSchema).and(
    type('unknown').describe(
      'For a custom routing accelerator, describes the endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
    ),
  ),
}).describe(
  'A complex type for the endpoint group for a custom routing accelerator. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
)

export type CustomRoutingEndpointGroupSchema = typeof CustomRoutingEndpointGroupSchema.infer

export const CreateCustomRoutingEndpointGroupResponseSchema = type({
  'EndpointGroup?': type(CustomRoutingEndpointGroupSchema).and(
    type('unknown').describe(
      'The information about the endpoint group created for a custom routing accelerator.',
    ),
  ),
})

export type CreateCustomRoutingEndpointGroupResponseSchema =
  typeof CreateCustomRoutingEndpointGroupResponseSchema.infer

export const CustomRoutingProtocolSchema = type("'TCP' | 'UDP'")

export type CustomRoutingProtocolSchema = typeof CustomRoutingProtocolSchema.infer

export const CustomRoutingProtocolsSchema = type(type(CustomRoutingProtocolSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type CustomRoutingProtocolsSchema = typeof CustomRoutingProtocolsSchema.infer

export const CustomRoutingDestinationConfigurationSchema = type({
  FromPort: type(PortNumberSchema).and(
    type('unknown').describe(
      'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
    ),
  ),
  ToPort: type(PortNumberSchema).and(
    type('unknown').describe(
      'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
    ),
  ),
  Protocols: type(CustomRoutingProtocolsSchema).and(
    type('unknown').describe(
      'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
    ),
  ),
}).describe(
  'For a custom routing accelerator, sets the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
)

export type CustomRoutingDestinationConfigurationSchema =
  typeof CustomRoutingDestinationConfigurationSchema.infer

export const CustomRoutingDestinationConfigurationsSchema = type(
  type(CustomRoutingDestinationConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type CustomRoutingDestinationConfigurationsSchema =
  typeof CustomRoutingDestinationConfigurationsSchema.infer

export const CreateCustomRoutingEndpointGroupRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the listener for a custom routing endpoint.',
    ),
  ),
  EndpointGroupRegion: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
    ),
  ),
  DestinationConfigurations: type(CustomRoutingDestinationConfigurationsSchema).and(
    type('unknown').describe(
      'Sets the port range and protocol for all endpoints (virtual private cloud subnets) in a custom routing endpoint group to accept client traffic on.',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
    ),
  ),
})

export type CreateCustomRoutingEndpointGroupRequestSchema =
  typeof CreateCustomRoutingEndpointGroupRequestSchema.infer

export const AcceleratorNotFoundExceptionSchema = type('unknown')

export type AcceleratorNotFoundExceptionSchema = typeof AcceleratorNotFoundExceptionSchema.infer

export const EndpointGroupAlreadyExistsExceptionSchema = type('unknown')

export type EndpointGroupAlreadyExistsExceptionSchema =
  typeof EndpointGroupAlreadyExistsExceptionSchema.infer

export const ListenerNotFoundExceptionSchema = type('unknown')

export type ListenerNotFoundExceptionSchema = typeof ListenerNotFoundExceptionSchema.infer

export const InvalidPortRangeExceptionSchema = type('unknown')

export type InvalidPortRangeExceptionSchema = typeof InvalidPortRangeExceptionSchema.infer

export const PortRangeSchema = type({
  'FromPort?': type(PortNumberSchema).and(
    type('unknown').describe('The first port in the range of ports, inclusive.'),
  ),
  'ToPort?': type(PortNumberSchema).and(
    type('unknown').describe('The last port in the range of ports, inclusive.'),
  ),
}).describe('A complex type for a range of ports for a listener.')

export type PortRangeSchema = typeof PortRangeSchema.infer

export const PortRangesSchema = type(type(PortRangeSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type PortRangesSchema = typeof PortRangesSchema.infer

export const CustomRoutingListenerSchema = type({
  'ListenerArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  'PortRanges?': type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
    ),
  ),
}).describe('A complex type for a listener for a custom routing accelerator.')

export type CustomRoutingListenerSchema = typeof CustomRoutingListenerSchema.infer

export const CreateCustomRoutingListenerResponseSchema = type({
  'Listener?': type(CustomRoutingListenerSchema).and(
    type('unknown').describe("The listener that you've created for a custom routing accelerator."),
  ),
})

export type CreateCustomRoutingListenerResponseSchema =
  typeof CreateCustomRoutingListenerResponseSchema.infer

export const CreateCustomRoutingListenerRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator for a custom routing listener.',
    ),
  ),
  PortRanges: type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
    ),
  ),
})

export type CreateCustomRoutingListenerRequestSchema =
  typeof CreateCustomRoutingListenerRequestSchema.infer

export const TrafficDialPercentageSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(100)

export type TrafficDialPercentageSchema = typeof TrafficDialPercentageSchema.infer

export const HealthCheckPortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type HealthCheckPortSchema = typeof HealthCheckPortSchema.infer

export const HealthCheckProtocolSchema = type("'TCP' | 'HTTP' | 'HTTPS'")

export type HealthCheckProtocolSchema = typeof HealthCheckProtocolSchema.infer

export const HealthCheckPathSchema = type('string')
  .and(/^\/[-a-zA-Z0-9@:%_\\+.~#?&\/=]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HealthCheckPathSchema = typeof HealthCheckPathSchema.infer

export const HealthCheckIntervalSecondsSchema = type('number.integer >= 10 & number.integer <= 30')

export type HealthCheckIntervalSecondsSchema = typeof HealthCheckIntervalSecondsSchema.infer

export const ThresholdCountSchema = type('number.integer >= 1 & number.integer <= 10')

export type ThresholdCountSchema = typeof ThresholdCountSchema.infer

export const PortOverrideSchema = type({
  'ListenerPort?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The listener port that you want to map to a specific endpoint port. This is the port that user traffic arrives to the Global Accelerator on.',
    ),
  ),
  'EndpointPort?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The endpoint port that you want a listener port to be mapped to. This is the port on the endpoint, such as the Application Load Balancer or Amazon EC2 instance.',
    ),
  ),
}).describe(
  '<p>Override specific listener ports used to route traffic to endpoints that are part of an endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
)

export type PortOverrideSchema = typeof PortOverrideSchema.infer

export const PortOverridesSchema = type(type(PortOverrideSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type PortOverridesSchema = typeof PortOverridesSchema.infer

export const EndpointGroupSchema = type({
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  'EndpointGroupRegion?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the endpoint group is located.'),
  ),
  'EndpointDescriptions?': type(EndpointDescriptionsSchema).and(
    type('unknown').describe('The list of endpoint objects.'),
  ),
  'TrafficDialPercentage?': type(TrafficDialPercentageSchema).and(
    type('unknown').describe(
      '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
    ),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe(
      '<p>The port that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. </p> <p>The default port is the port for the listener that this endpoint group is associated with. If the listener port is a list, Global Accelerator uses the first specified port in the list of ports.</p>',
    ),
  ),
  'HealthCheckProtocol?': type(HealthCheckProtocolSchema).and(
    type('unknown').describe(
      'The protocol that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. The default value is TCP.',
    ),
  ),
  'HealthCheckPath?': type(HealthCheckPathSchema).and(
    type('unknown').describe(
      'If the protocol is HTTP/S, then this value provides the ping path that Global Accelerator uses for the destination on the endpoints for health checks. The default is slash (/).',
    ),
  ),
  'HealthCheckIntervalSeconds?': type(HealthCheckIntervalSecondsSchema).and(
    type('unknown').describe(
      'The time—10 seconds or 30 seconds—between health checks for each endpoint. The default value is 30.',
    ),
  ),
  'ThresholdCount?': type(ThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
    ),
  ),
  'PortOverrides?': type(PortOverridesSchema).and(
    type('unknown').describe(
      'Allows you to override the destination ports used to route traffic to an endpoint. Using a port override lets you map a list of external destination ports (that your users send traffic to) to a list of internal destination ports that you want an application endpoint to receive traffic on. ',
    ),
  ),
}).describe(
  'A complex type for the endpoint group. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
)

export type EndpointGroupSchema = typeof EndpointGroupSchema.infer

export const CreateEndpointGroupResponseSchema = type({
  'EndpointGroup?': type(EndpointGroupSchema).and(
    type('unknown').describe('The information about the endpoint group that was created.'),
  ),
})

export type CreateEndpointGroupResponseSchema = typeof CreateEndpointGroupResponseSchema.infer

export const CreateEndpointGroupRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  EndpointGroupRegion: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
    ),
  ),
  'EndpointConfigurations?': type(EndpointConfigurationsSchema).and(
    type('unknown').describe('The list of endpoint objects.'),
  ),
  'TrafficDialPercentage?': type(TrafficDialPercentageSchema).and(
    type('unknown').describe(
      '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
    ),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe(
      'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If listener port is a list of ports, Global Accelerator uses the first port in the list.',
    ),
  ),
  'HealthCheckProtocol?': type(HealthCheckProtocolSchema).and(
    type('unknown').describe(
      'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
    ),
  ),
  'HealthCheckPath?': type(HealthCheckPathSchema).and(
    type('unknown').describe(
      'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
    ),
  ),
  'HealthCheckIntervalSeconds?': type(HealthCheckIntervalSecondsSchema).and(
    type('unknown').describe(
      'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
    ),
  ),
  'ThresholdCount?': type(ThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
    ),
  ),
  'PortOverrides?': type(PortOverridesSchema).and(
    type('unknown').describe(
      '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateEndpointGroupRequestSchema = typeof CreateEndpointGroupRequestSchema.infer

export const ClientAffinitySchema = type("'NONE' | 'SOURCE_IP'")

export type ClientAffinitySchema = typeof ClientAffinitySchema.infer

export const ListenerSchema = type({
  'ListenerArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  'PortRanges?': type(PortRangesSchema).and(
    type('unknown').describe(
      'The list of port ranges for the connections from clients to the accelerator.',
    ),
  ),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe('The protocol for the connections from clients to the accelerator.'),
  ),
  'ClientAffinity?': type(ClientAffinitySchema).and(
    type('unknown').describe(
      '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
    ),
  ),
}).describe('A complex type for a listener.')

export type ListenerSchema = typeof ListenerSchema.infer

export const CreateListenerResponseSchema = type({
  'Listener?': type(ListenerSchema).and(
    type('unknown').describe("The listener that you've created."),
  ),
})

export type CreateListenerResponseSchema = typeof CreateListenerResponseSchema.infer

export const CreateListenerRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your accelerator.'),
  ),
  PortRanges: type(PortRangesSchema).and(
    type('unknown').describe(
      'The list of port ranges to support for connections from clients to your accelerator.',
    ),
  ),
  Protocol: type(ProtocolSchema).and(
    type('unknown').describe('The protocol for connections from clients to your accelerator.'),
  ),
  'ClientAffinity?': type(ClientAffinitySchema).and(
    type('unknown').describe(
      '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
    ),
  ),
})

export type CreateListenerRequestSchema = typeof CreateListenerRequestSchema.infer

export const DeleteAcceleratorRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an accelerator.'),
  ),
})

export type DeleteAcceleratorRequestSchema = typeof DeleteAcceleratorRequestSchema.infer

export const AcceleratorNotDisabledExceptionSchema = type('unknown')

export type AcceleratorNotDisabledExceptionSchema =
  typeof AcceleratorNotDisabledExceptionSchema.infer

export const AssociatedListenerFoundExceptionSchema = type('unknown')

export type AssociatedListenerFoundExceptionSchema =
  typeof AssociatedListenerFoundExceptionSchema.infer

export const DeleteCustomRoutingAcceleratorRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom routing accelerator to delete.',
    ),
  ),
})

export type DeleteCustomRoutingAcceleratorRequestSchema =
  typeof DeleteCustomRoutingAcceleratorRequestSchema.infer

export const DeleteCustomRoutingEndpointGroupRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group to delete.'),
  ),
})

export type DeleteCustomRoutingEndpointGroupRequestSchema =
  typeof DeleteCustomRoutingEndpointGroupRequestSchema.infer

export const DeleteCustomRoutingListenerRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener to delete.'),
  ),
})

export type DeleteCustomRoutingListenerRequestSchema =
  typeof DeleteCustomRoutingListenerRequestSchema.infer

export const AssociatedEndpointGroupFoundExceptionSchema = type('unknown')

export type AssociatedEndpointGroupFoundExceptionSchema =
  typeof AssociatedEndpointGroupFoundExceptionSchema.infer

export const DeleteEndpointGroupRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group to delete.'),
  ),
})

export type DeleteEndpointGroupRequestSchema = typeof DeleteEndpointGroupRequestSchema.infer

export const DeleteListenerRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
})

export type DeleteListenerRequestSchema = typeof DeleteListenerRequestSchema.infer

export const DenyCustomRoutingTrafficRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  EndpointId: type(GenericStringSchema).and(
    type('unknown').describe(
      'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
    ),
  ),
  'DestinationAddresses?': type(DestinationAddressesSchema).and(
    type('unknown').describe(
      'A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to prevent from receiving traffic. The IP addresses must be a subset of the IP addresses allowed for the VPC subnet associated with the endpoint group.',
    ),
  ),
  'DestinationPorts?': type(DestinationPortsSchema).and(
    type('unknown').describe(
      'A list of specific Amazon EC2 instance ports (destination ports) in a subnet endpoint that you want to prevent from receiving traffic.',
    ),
  ),
  'DenyAllTrafficToEndpoint?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint <i>cannot</i> receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>no</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that cannot receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
    ),
  ),
})

export type DenyCustomRoutingTrafficRequestSchema =
  typeof DenyCustomRoutingTrafficRequestSchema.infer

export const DeprovisionByoipCidrResponseSchema = type({
  'ByoipCidr?': type(ByoipCidrSchema).and(
    type('unknown').describe('Information about the address range.'),
  ),
})

export type DeprovisionByoipCidrResponseSchema = typeof DeprovisionByoipCidrResponseSchema.infer

export const DeprovisionByoipCidrRequestSchema = type({
  Cidr: type(GenericStringSchema).and(
    type('unknown').describe(
      'The address range, in CIDR notation. The prefix must be the same prefix that you specified when you provisioned the address range.',
    ),
  ),
})

export type DeprovisionByoipCidrRequestSchema = typeof DeprovisionByoipCidrRequestSchema.infer

export const DescribeAcceleratorResponseSchema = type({
  'Accelerator?': type(AcceleratorSchema).and(
    type('unknown').describe('The description of the accelerator.'),
  ),
})

export type DescribeAcceleratorResponseSchema = typeof DescribeAcceleratorResponseSchema.infer

export const DescribeAcceleratorRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the accelerator to describe.'),
  ),
})

export type DescribeAcceleratorRequestSchema = typeof DescribeAcceleratorRequestSchema.infer

export const AcceleratorAttributesSchema = type({
  'FlowLogsEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'FlowLogsS3Bucket?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
    ),
  ),
  'FlowLogsS3Prefix?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
    ),
  ),
}).describe('Attributes of an accelerator.')

export type AcceleratorAttributesSchema = typeof AcceleratorAttributesSchema.infer

export const DescribeAcceleratorAttributesResponseSchema = type({
  'AcceleratorAttributes?': type(AcceleratorAttributesSchema).and(
    type('unknown').describe('The attributes of the accelerator.'),
  ),
})

export type DescribeAcceleratorAttributesResponseSchema =
  typeof DescribeAcceleratorAttributesResponseSchema.infer

export const DescribeAcceleratorAttributesRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator with the attributes that you want to describe.',
    ),
  ),
})

export type DescribeAcceleratorAttributesRequestSchema =
  typeof DescribeAcceleratorAttributesRequestSchema.infer

export const DescribeCustomRoutingAcceleratorResponseSchema = type({
  'Accelerator?': type(CustomRoutingAcceleratorSchema).and(
    type('unknown').describe('The description of the custom routing accelerator.'),
  ),
})

export type DescribeCustomRoutingAcceleratorResponseSchema =
  typeof DescribeCustomRoutingAcceleratorResponseSchema.infer

export const DescribeCustomRoutingAcceleratorRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the accelerator to describe.'),
  ),
})

export type DescribeCustomRoutingAcceleratorRequestSchema =
  typeof DescribeCustomRoutingAcceleratorRequestSchema.infer

export const CustomRoutingAcceleratorAttributesSchema = type({
  'FlowLogsEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'FlowLogsS3Bucket?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
    ),
  ),
  'FlowLogsS3Prefix?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
    ),
  ),
}).describe('Attributes of a custom routing accelerator.')

export type CustomRoutingAcceleratorAttributesSchema =
  typeof CustomRoutingAcceleratorAttributesSchema.infer

export const DescribeCustomRoutingAcceleratorAttributesResponseSchema = type({
  'AcceleratorAttributes?': type(CustomRoutingAcceleratorAttributesSchema).and(
    type('unknown').describe('The attributes of the custom routing accelerator.'),
  ),
})

export type DescribeCustomRoutingAcceleratorAttributesResponseSchema =
  typeof DescribeCustomRoutingAcceleratorAttributesResponseSchema.infer

export const DescribeCustomRoutingAcceleratorAttributesRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom routing accelerator to describe the attributes for.',
    ),
  ),
})

export type DescribeCustomRoutingAcceleratorAttributesRequestSchema =
  typeof DescribeCustomRoutingAcceleratorAttributesRequestSchema.infer

export const DescribeCustomRoutingEndpointGroupResponseSchema = type({
  'EndpointGroup?': type(CustomRoutingEndpointGroupSchema).and(
    type('unknown').describe(
      'The description of an endpoint group for a custom routing accelerator.',
    ),
  ),
})

export type DescribeCustomRoutingEndpointGroupResponseSchema =
  typeof DescribeCustomRoutingEndpointGroupResponseSchema.infer

export const DescribeCustomRoutingEndpointGroupRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group to describe.'),
  ),
})

export type DescribeCustomRoutingEndpointGroupRequestSchema =
  typeof DescribeCustomRoutingEndpointGroupRequestSchema.infer

export const DescribeCustomRoutingListenerResponseSchema = type({
  'Listener?': type(CustomRoutingListenerSchema).and(
    type('unknown').describe('The description of a listener for a custom routing accelerator.'),
  ),
})

export type DescribeCustomRoutingListenerResponseSchema =
  typeof DescribeCustomRoutingListenerResponseSchema.infer

export const DescribeCustomRoutingListenerRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener to describe.'),
  ),
})

export type DescribeCustomRoutingListenerRequestSchema =
  typeof DescribeCustomRoutingListenerRequestSchema.infer

export const DescribeEndpointGroupResponseSchema = type({
  'EndpointGroup?': type(EndpointGroupSchema).and(
    type('unknown').describe('The description of an endpoint group.'),
  ),
})

export type DescribeEndpointGroupResponseSchema = typeof DescribeEndpointGroupResponseSchema.infer

export const DescribeEndpointGroupRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group to describe.'),
  ),
})

export type DescribeEndpointGroupRequestSchema = typeof DescribeEndpointGroupRequestSchema.infer

export const DescribeListenerResponseSchema = type({
  'Listener?': type(ListenerSchema).and(type('unknown').describe('The description of a listener.')),
})

export type DescribeListenerResponseSchema = typeof DescribeListenerResponseSchema.infer

export const DescribeListenerRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener to describe.'),
  ),
})

export type DescribeListenerRequestSchema = typeof DescribeListenerRequestSchema.infer

export const AcceleratorsSchema = type(AcceleratorSchema).array()

export type AcceleratorsSchema = typeof AcceleratorsSchema.infer

export const ListAcceleratorsResponseSchema = type({
  'Accelerators?': type(AcceleratorsSchema).and(
    type('unknown').describe('The list of accelerators for a customer account.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListAcceleratorsResponseSchema = typeof ListAcceleratorsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListAcceleratorsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of Global Accelerator objects that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListAcceleratorsRequestSchema = typeof ListAcceleratorsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenExceptionSchema = typeof InvalidNextTokenExceptionSchema.infer

export const ByoipCidrsSchema = type(ByoipCidrSchema).array()

export type ByoipCidrsSchema = typeof ByoipCidrsSchema.infer

export const ListByoipCidrsResponseSchema = type({
  'ByoipCidrs?': type(ByoipCidrsSchema).and(
    type('unknown').describe('Information about your address ranges.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
})

export type ListByoipCidrsResponseSchema = typeof ListByoipCidrsResponseSchema.infer

export const ListByoipCidrsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
})

export type ListByoipCidrsRequestSchema = typeof ListByoipCidrsRequestSchema.infer

export const CustomRoutingAcceleratorsSchema = type(CustomRoutingAcceleratorSchema).array()

export type CustomRoutingAcceleratorsSchema = typeof CustomRoutingAcceleratorsSchema.infer

export const ListCustomRoutingAcceleratorsResponseSchema = type({
  'Accelerators?': type(CustomRoutingAcceleratorsSchema).and(
    type('unknown').describe('The list of custom routing accelerators for a customer account.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingAcceleratorsResponseSchema =
  typeof ListCustomRoutingAcceleratorsResponseSchema.infer

export const ListCustomRoutingAcceleratorsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of custom routing Global Accelerator objects that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingAcceleratorsRequestSchema =
  typeof ListCustomRoutingAcceleratorsRequestSchema.infer

export const CustomRoutingEndpointGroupsSchema = type(CustomRoutingEndpointGroupSchema).array()

export type CustomRoutingEndpointGroupsSchema = typeof CustomRoutingEndpointGroupsSchema.infer

export const ListCustomRoutingEndpointGroupsResponseSchema = type({
  'EndpointGroups?': type(CustomRoutingEndpointGroupsSchema).and(
    type('unknown').describe(
      'The list of the endpoint groups associated with a listener for a custom routing accelerator.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingEndpointGroupsResponseSchema =
  typeof ListCustomRoutingEndpointGroupsResponseSchema.infer

export const ListCustomRoutingEndpointGroupsRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of endpoint group objects that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingEndpointGroupsRequestSchema =
  typeof ListCustomRoutingEndpointGroupsRequestSchema.infer

export const CustomRoutingListenersSchema = type(CustomRoutingListenerSchema).array()

export type CustomRoutingListenersSchema = typeof CustomRoutingListenersSchema.infer

export const ListCustomRoutingListenersResponseSchema = type({
  'Listeners?': type(CustomRoutingListenersSchema).and(
    type('unknown').describe('The list of listeners for a custom routing accelerator.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingListenersResponseSchema =
  typeof ListCustomRoutingListenersResponseSchema.infer

export const ListCustomRoutingListenersRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of listener objects that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingListenersRequestSchema =
  typeof ListCustomRoutingListenersRequestSchema.infer

export const SocketAddressSchema = type({
  'IpAddress?': type(GenericStringSchema).and(
    type('unknown').describe('The IP address for the socket address.'),
  ),
  'Port?': type(PortNumberSchema).and(type('unknown').describe('The port for the socket address.')),
}).describe('An IP address/port combination.')

export type SocketAddressSchema = typeof SocketAddressSchema.infer

export const CustomRoutingDestinationTrafficStateSchema = type("'ALLOW' | 'DENY'")

export type CustomRoutingDestinationTrafficStateSchema =
  typeof CustomRoutingDestinationTrafficStateSchema.infer

export const PortMappingSchema = type({
  'AcceleratorPort?': type(PortNumberSchema).and(type('unknown').describe('The accelerator port.')),
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  'EndpointId?': type(GenericStringSchema).and(
    type('unknown').describe('The IP address of the VPC subnet (the subnet ID).'),
  ),
  'DestinationSocketAddress?': type(SocketAddressSchema).and(
    type('unknown').describe(
      'The EC2 instance IP address and port number in the virtual private cloud (VPC) subnet.',
    ),
  ),
  'Protocols?': type(CustomRoutingProtocolsSchema).and(
    type('unknown').describe('The protocols supported by the endpoint group.'),
  ),
  'DestinationTrafficState?': type(CustomRoutingDestinationTrafficStateSchema).and(
    type('unknown').describe(
      'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
    ),
  ),
}).describe(
  'Returns the ports and associated IP addresses and ports of Amazon EC2 instances in your virtual private cloud (VPC) subnets. Custom routing is a port mapping protocol in Global Accelerator that statically associates port ranges with VPC subnets, which allows Global Accelerator to route to specific instances and ports within one or more subnets. ',
)

export type PortMappingSchema = typeof PortMappingSchema.infer

export const PortMappingsSchema = type(PortMappingSchema).array()

export type PortMappingsSchema = typeof PortMappingsSchema.infer

export const ListCustomRoutingPortMappingsResponseSchema = type({
  'PortMappings?': type(PortMappingsSchema).and(
    type('unknown').describe('The port mappings for a custom routing accelerator.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingPortMappingsResponseSchema =
  typeof ListCustomRoutingPortMappingsResponseSchema.infer

export const PortMappingsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 20000')

export type PortMappingsMaxResultsSchema = typeof PortMappingsMaxResultsSchema.infer

export const ListCustomRoutingPortMappingsRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
    ),
  ),
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
    ),
  ),
  'MaxResults?': type(PortMappingsMaxResultsSchema).and(
    type('unknown').describe(
      'The number of destination port mappings that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingPortMappingsRequestSchema =
  typeof ListCustomRoutingPortMappingsRequestSchema.infer

export const SocketAddressesSchema = type(SocketAddressSchema).array()

export type SocketAddressesSchema = typeof SocketAddressesSchema.infer

export const DestinationPortMappingSchema = type({
  'AcceleratorArn?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom routing accelerator that you have port mappings for.',
    ),
  ),
  'AcceleratorSocketAddresses?': type(SocketAddressesSchema).and(
    type('unknown').describe(
      'The IP address/port combinations (sockets) that map to a given destination socket address.',
    ),
  ),
  'EndpointGroupArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  'EndpointId?': type(GenericStringSchema).and(
    type('unknown').describe('The ID for the virtual private cloud (VPC) subnet.'),
  ),
  'EndpointGroupRegion?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region for the endpoint group.'),
  ),
  'DestinationSocketAddress?': type(SocketAddressSchema).and(
    type('unknown').describe(
      'The endpoint IP address/port combination for traffic received on the accelerator socket address.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
    ),
  ),
  'DestinationTrafficState?': type(CustomRoutingDestinationTrafficStateSchema).and(
    type('unknown').describe(
      'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
    ),
  ),
}).describe('The port mappings for a specified endpoint IP address (destination).')

export type DestinationPortMappingSchema = typeof DestinationPortMappingSchema.infer

export const DestinationPortMappingsSchema = type(DestinationPortMappingSchema).array()

export type DestinationPortMappingsSchema = typeof DestinationPortMappingsSchema.infer

export const ListCustomRoutingPortMappingsByDestinationResponseSchema = type({
  'DestinationPortMappings?': type(DestinationPortMappingsSchema).and(
    type('unknown').describe(
      'The port mappings for the endpoint IP address that you specified in the request.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingPortMappingsByDestinationResponseSchema =
  typeof ListCustomRoutingPortMappingsByDestinationResponseSchema.infer

export const ListCustomRoutingPortMappingsByDestinationRequestSchema = type({
  EndpointId: type(GenericStringSchema).and(
    type('unknown').describe('The ID for the virtual private cloud (VPC) subnet.'),
  ),
  DestinationAddress: type(GenericStringSchema).and(
    type('unknown').describe(
      'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
    ),
  ),
  'MaxResults?': type(PortMappingsMaxResultsSchema).and(
    type('unknown').describe(
      'The number of destination port mappings that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListCustomRoutingPortMappingsByDestinationRequestSchema =
  typeof ListCustomRoutingPortMappingsByDestinationRequestSchema.infer

export const EndpointNotFoundExceptionSchema = type('unknown')

export type EndpointNotFoundExceptionSchema = typeof EndpointNotFoundExceptionSchema.infer

export const EndpointGroupsSchema = type(EndpointGroupSchema).array()

export type EndpointGroupsSchema = typeof EndpointGroupsSchema.infer

export const ListEndpointGroupsResponseSchema = type({
  'EndpointGroups?': type(EndpointGroupsSchema).and(
    type('unknown').describe('The list of the endpoint groups associated with a listener.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListEndpointGroupsResponseSchema = typeof ListEndpointGroupsResponseSchema.infer

export const ListEndpointGroupsRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of endpoint group objects that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListEndpointGroupsRequestSchema = typeof ListEndpointGroupsRequestSchema.infer

export const ListenersSchema = type(ListenerSchema).array()

export type ListenersSchema = typeof ListenersSchema.infer

export const ListListenersResponseSchema = type({
  'Listeners?': type(ListenersSchema).and(
    type('unknown').describe('The list of listeners for an accelerator.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListListenersResponseSchema = typeof ListListenersResponseSchema.infer

export const ListListenersRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of listener objects that you want to return with this call. The default value is 10.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results. You receive this token from a previous call.',
    ),
  ),
})

export type ListListenersRequestSchema = typeof ListListenersRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Root level tag for the Tags parameters.'),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type ResourceArnSchema = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator to list tags for. An ARN uniquely identifies an accelerator.',
    ),
  ),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ProvisionByoipCidrResponseSchema = type({
  'ByoipCidr?': type(ByoipCidrSchema).and(
    type('unknown').describe('Information about the address range.'),
  ),
})

export type ProvisionByoipCidrResponseSchema = typeof ProvisionByoipCidrResponseSchema.infer

export const CidrAuthorizationContextSchema = type({
  Message: type(GenericStringSchema).and(
    type('unknown').describe('The plain-text authorization message for the prefix and account.'),
  ),
  Signature: type(GenericStringSchema).and(
    type('unknown').describe('The signed authorization message for the prefix and account.'),
  ),
}).describe(
  '<p>Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
)

export type CidrAuthorizationContextSchema = typeof CidrAuthorizationContextSchema.infer

export const ProvisionByoipCidrRequestSchema = type({
  Cidr: type(GenericStringSchema).and(
    type('unknown').describe(
      "The public IPv4 address range, in CIDR notation. The most specific IP prefix that you can specify is /24. The address range cannot overlap with another address range that you've brought to this or another Region.",
    ),
  ),
  CidrAuthorizationContext: type(CidrAuthorizationContextSchema).and(
    type('unknown').describe(
      'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP. ',
    ),
  ),
})

export type ProvisionByoipCidrRequestSchema = typeof ProvisionByoipCidrRequestSchema.infer

export const EndpointIdsSchema = type(GenericStringSchema).array()

export type EndpointIdsSchema = typeof EndpointIdsSchema.infer

export const RemoveCustomRoutingEndpointsRequestSchema = type({
  EndpointIds: type(EndpointIdsSchema).and(
    type('unknown').describe(
      'The IDs for the endpoints. For custom routing accelerators, endpoint IDs are the virtual private cloud (VPC) subnet IDs. ',
    ),
  ),
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the endpoint group to remove endpoints from.',
    ),
  ),
})

export type RemoveCustomRoutingEndpointsRequestSchema =
  typeof RemoveCustomRoutingEndpointsRequestSchema.infer

export const EndpointIdentifierSchema = type({
  EndpointId: type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
    ),
  ),
  'ClientIPPreservationEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. </p> <p>If the value is set to true, the client's IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p>",
    ),
  ),
}).describe(
  'A complex type for an endpoint. Specifies information about the endpoint to remove from the endpoint group.',
)

export type EndpointIdentifierSchema = typeof EndpointIdentifierSchema.infer

export const EndpointIdentifiersSchema = type(type(EndpointIdentifierSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EndpointIdentifiersSchema = typeof EndpointIdentifiersSchema.infer

export const RemoveEndpointsRequestSchema = type({
  EndpointIdentifiers: type(EndpointIdentifiersSchema).and(
    type('unknown').describe('The identifiers of the endpoints that you want to remove.'),
  ),
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
})

export type RemoveEndpointsRequestSchema = typeof RemoveEndpointsRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Global Accelerator resource to add tags to. An ARN uniquely identifies a resource.',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'The tags to add to a resource. A tag consists of a key and a value that you define.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeysSchema = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Global Accelerator resource to remove tags from. An ARN uniquely identifies a resource.',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe(
      'The tag key pairs that you want to remove from the specified resources.',
    ),
  ),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAcceleratorResponseSchema = type({
  'Accelerator?': type(AcceleratorSchema).and(
    type('unknown').describe('Information about the updated accelerator.'),
  ),
})

export type UpdateAcceleratorResponseSchema = typeof UpdateAcceleratorResponseSchema.infer

export const UpdateAcceleratorRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the accelerator to update.'),
  ),
  'Name?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
    ),
  ),
  'Enabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
    ),
  ),
})

export type UpdateAcceleratorRequestSchema = typeof UpdateAcceleratorRequestSchema.infer

export const UpdateAcceleratorAttributesResponseSchema = type({
  'AcceleratorAttributes?': type(AcceleratorAttributesSchema).and(
    type('unknown').describe('Updated attributes for the accelerator.'),
  ),
})

export type UpdateAcceleratorAttributesResponseSchema =
  typeof UpdateAcceleratorAttributesResponseSchema.infer

export const UpdateAcceleratorAttributesRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accelerator that you want to update.',
    ),
  ),
  'FlowLogsEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow Logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'FlowLogsS3Bucket?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
    ),
  ),
  'FlowLogsS3Prefix?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
    ),
  ),
})

export type UpdateAcceleratorAttributesRequestSchema =
  typeof UpdateAcceleratorAttributesRequestSchema.infer

export const UpdateCustomRoutingAcceleratorResponseSchema = type({
  'Accelerator?': type(CustomRoutingAcceleratorSchema).and(
    type('unknown').describe('Information about the updated custom routing accelerator.'),
  ),
})

export type UpdateCustomRoutingAcceleratorResponseSchema =
  typeof UpdateCustomRoutingAcceleratorResponseSchema.infer

export const UpdateCustomRoutingAcceleratorRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the accelerator to update.'),
  ),
  'Name?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
    ),
  ),
  'Enabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
    ),
  ),
})

export type UpdateCustomRoutingAcceleratorRequestSchema =
  typeof UpdateCustomRoutingAcceleratorRequestSchema.infer

export const UpdateCustomRoutingAcceleratorAttributesResponseSchema = type({
  'AcceleratorAttributes?': type(CustomRoutingAcceleratorAttributesSchema).and(
    type('unknown').describe('Updated custom routing accelerator.'),
  ),
})

export type UpdateCustomRoutingAcceleratorAttributesResponseSchema =
  typeof UpdateCustomRoutingAcceleratorAttributesResponseSchema.infer

export const UpdateCustomRoutingAcceleratorAttributesRequestSchema = type({
  AcceleratorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom routing accelerator to update attributes for.',
    ),
  ),
  'FlowLogsEnabled?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  'FlowLogsS3Bucket?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
    ),
  ),
  'FlowLogsS3Prefix?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
    ),
  ),
})

export type UpdateCustomRoutingAcceleratorAttributesRequestSchema =
  typeof UpdateCustomRoutingAcceleratorAttributesRequestSchema.infer

export const UpdateCustomRoutingListenerResponseSchema = type({
  'Listener?': type(CustomRoutingListenerSchema).and(
    type('unknown').describe(
      'Information for the updated listener for a custom routing accelerator.',
    ),
  ),
})

export type UpdateCustomRoutingListenerResponseSchema =
  typeof UpdateCustomRoutingListenerResponseSchema.infer

export const UpdateCustomRoutingListenerRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener to update.'),
  ),
  PortRanges: type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The updated port range to support for connections from clients to your accelerator. If you remove ports that are currently being used by a subnet endpoint, the call fails.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
    ),
  ),
})

export type UpdateCustomRoutingListenerRequestSchema =
  typeof UpdateCustomRoutingListenerRequestSchema.infer

export const UpdateEndpointGroupResponseSchema = type({
  'EndpointGroup?': type(EndpointGroupSchema).and(
    type('unknown').describe('The information about the endpoint group that was updated.'),
  ),
})

export type UpdateEndpointGroupResponseSchema = typeof UpdateEndpointGroupResponseSchema.infer

export const UpdateEndpointGroupRequestSchema = type({
  EndpointGroupArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint group.'),
  ),
  'EndpointConfigurations?': type(EndpointConfigurationsSchema).and(
    type('unknown').describe(
      'The list of endpoint objects. A resource must be valid and active when you add it as an endpoint.',
    ),
  ),
  'TrafficDialPercentage?': type(TrafficDialPercentageSchema).and(
    type('unknown').describe(
      '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
    ),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe(
      'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If the listener port is a list of ports, Global Accelerator uses the first port in the list.',
    ),
  ),
  'HealthCheckProtocol?': type(HealthCheckProtocolSchema).and(
    type('unknown').describe(
      'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
    ),
  ),
  'HealthCheckPath?': type(HealthCheckPathSchema).and(
    type('unknown').describe(
      'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
    ),
  ),
  'HealthCheckIntervalSeconds?': type(HealthCheckIntervalSecondsSchema).and(
    type('unknown').describe(
      'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
    ),
  ),
  'ThresholdCount?': type(ThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
    ),
  ),
  'PortOverrides?': type(PortOverridesSchema).and(
    type('unknown').describe(
      '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
})

export type UpdateEndpointGroupRequestSchema = typeof UpdateEndpointGroupRequestSchema.infer

export const UpdateListenerResponseSchema = type({
  'Listener?': type(ListenerSchema).and(
    type('unknown').describe('Information for the updated listener.'),
  ),
})

export type UpdateListenerResponseSchema = typeof UpdateListenerResponseSchema.infer

export const UpdateListenerRequestSchema = type({
  ListenerArn: type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener to update.'),
  ),
  'PortRanges?': type(PortRangesSchema).and(
    type('unknown').describe(
      'The updated list of port ranges for the connections from clients to the accelerator.',
    ),
  ),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe(
      'The updated protocol for the connections from clients to the accelerator.',
    ),
  ),
  'ClientAffinity?': type(ClientAffinitySchema).and(
    type('unknown').describe(
      '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
    ),
  ),
})

export type UpdateListenerRequestSchema = typeof UpdateListenerRequestSchema.infer

export const WithdrawByoipCidrResponseSchema = type({
  'ByoipCidr?': type(ByoipCidrSchema).and(
    type('unknown').describe('Information about the address pool.'),
  ),
})

export type WithdrawByoipCidrResponseSchema = typeof WithdrawByoipCidrResponseSchema.infer

export const WithdrawByoipCidrRequestSchema = type({
  Cidr: type(GenericStringSchema).and(
    type('unknown').describe('The address range, in CIDR notation.'),
  ),
})

export type WithdrawByoipCidrRequestSchema = typeof WithdrawByoipCidrRequestSchema.infer
