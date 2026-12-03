import { type } from 'arktype'

export const ResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const ArnSchema = type('string')

export type ArnSchema = typeof ArnSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const AccountIdSchema = type('string').narrow(
  (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
)

export type AccountIdSchema = typeof AccountIdSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const ResourceMetadataSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the resource.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  uid: type(StringSchema).and(type('unknown').describe('The unique identifier for the resource.')),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
}).describe('An object that represents metadata for a resource.')

export type ResourceMetadataSchema = typeof ResourceMetadataSchema.infer

export const DefaultGatewayRouteRewriteSchema = type("'ENABLED' | 'DISABLED'")

export type DefaultGatewayRouteRewriteSchema = typeof DefaultGatewayRouteRewriteSchema.infer

export const GatewayRouteHostnameRewriteSchema = type({
  'defaultTargetHostname?': type(DefaultGatewayRouteRewriteSchema).and(
    type('unknown').describe('The default target host name to write to.'),
  ),
}).describe('An object representing the gateway route host name to rewrite.')

export type GatewayRouteHostnameRewriteSchema = typeof GatewayRouteHostnameRewriteSchema.infer

export const GrpcGatewayRouteRewriteSchema = type({
  'hostname?': type(GatewayRouteHostnameRewriteSchema).and(
    type('unknown').describe('The host name of the gateway route to rewrite.'),
  ),
}).describe('An object that represents the gateway route to rewrite.')

export type GrpcGatewayRouteRewriteSchema = typeof GrpcGatewayRouteRewriteSchema.infer

export const ListenerPortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type ListenerPortSchema = typeof ListenerPortSchema.infer

export const GatewayRouteVirtualServiceSchema = type({
  virtualServiceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual service that traffic is routed to.'),
  ),
}).describe('An object that represents the virtual service that traffic is routed to.')

export type GatewayRouteVirtualServiceSchema = typeof GatewayRouteVirtualServiceSchema.infer

export const GatewayRouteTargetSchema = type({
  'port?': type(ListenerPortSchema).and(
    type('unknown').describe('The port number of the gateway route target.'),
  ),
  virtualService: type(GatewayRouteVirtualServiceSchema).and(
    type('unknown').describe('An object that represents a virtual service gateway route target.'),
  ),
}).describe('An object that represents a gateway route target.')

export type GatewayRouteTargetSchema = typeof GatewayRouteTargetSchema.infer

export const GrpcGatewayRouteActionSchema = type({
  'rewrite?': type(GrpcGatewayRouteRewriteSchema).and(
    type('unknown').describe('The gateway route action to rewrite.'),
  ),
  target: type(GatewayRouteTargetSchema).and(
    type('unknown').describe(
      'An object that represents the target that traffic is routed to when a request matches the gateway route.',
    ),
  ),
}).describe('An object that represents the action to take if a match is determined.')

export type GrpcGatewayRouteActionSchema = typeof GrpcGatewayRouteActionSchema.infer

export const ExactHostNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type ExactHostNameSchema = typeof ExactHostNameSchema.infer

export const SuffixHostnameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type SuffixHostnameSchema = typeof SuffixHostnameSchema.infer

export const GatewayRouteHostnameMatchSchema = type({
  'exact?': type(ExactHostNameSchema).and(
    type('unknown').describe('The exact host name to match on.'),
  ),
  'suffix?': type(SuffixHostnameSchema).and(
    type('unknown').describe('The specified ending characters of the host name to match on.'),
  ),
}).describe('An object representing the gateway route host name to match.')

export type GatewayRouteHostnameMatchSchema = typeof GatewayRouteHostnameMatchSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const HeaderMatchSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HeaderMatchSchema = typeof HeaderMatchSchema.infer

export const MatchRangeSchema = type({
  end: type(LongSchema).and(type('unknown').describe('The end of the range.')),
  start: type(LongSchema).and(type('unknown').describe('The start of the range.')),
}).describe(
  'An object that represents the range of values to match on. The first character of the range is included in the range, though the last character is not. For example, if the range specified were 1-100, only values 1-99 would be matched.',
)

export type MatchRangeSchema = typeof MatchRangeSchema.infer

export const GrpcMetadataMatchMethodSchema = type({
  'exact?': type(HeaderMatchSchema).and(
    type('unknown').describe('The exact method header to be matched on.'),
  ),
  'prefix?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The specified beginning characters of the method header to be matched on.',
    ),
  ),
  'range?': MatchRangeSchema,
  'regex?': type(HeaderMatchSchema).and(
    type('unknown').describe('The regex used to match the method header.'),
  ),
  'suffix?': type(HeaderMatchSchema).and(
    type('unknown').describe('The specified ending characters of the method header to match on.'),
  ),
}).describe('An object representing the method header to be matched.')

export type GrpcMetadataMatchMethodSchema = typeof GrpcMetadataMatchMethodSchema.infer

export const HeaderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type HeaderNameSchema = typeof HeaderNameSchema.infer

export const GrpcGatewayRouteMetadataSchema = type({
  'invert?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
    ),
  ),
  'match?': type(GrpcMetadataMatchMethodSchema).and(
    type('unknown').describe('The criteria for determining a metadata match.'),
  ),
  name: type(HeaderNameSchema).and(
    type('unknown').describe('A name for the gateway route metadata.'),
  ),
}).describe('An object representing the metadata of the gateway route.')

export type GrpcGatewayRouteMetadataSchema = typeof GrpcGatewayRouteMetadataSchema.infer

export const GrpcGatewayRouteMetadataListSchema = type(
  type(GrpcGatewayRouteMetadataSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type GrpcGatewayRouteMetadataListSchema = typeof GrpcGatewayRouteMetadataListSchema.infer

export const ServiceNameSchema = type('string')

export type ServiceNameSchema = typeof ServiceNameSchema.infer

export const GrpcGatewayRouteMatchSchema = type({
  'hostname?': type(GatewayRouteHostnameMatchSchema).and(
    type('unknown').describe('The gateway route host name to be matched on.'),
  ),
  'metadata?': type(GrpcGatewayRouteMetadataListSchema).and(
    type('unknown').describe('The gateway route metadata to be matched on.'),
  ),
  'port?': type(ListenerPortSchema).and(
    type('unknown').describe('The port number to match from the request.'),
  ),
  'serviceName?': type(ServiceNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name for the service to match from the request.',
    ),
  ),
}).describe('An object that represents the criteria for determining a request match.')

export type GrpcGatewayRouteMatchSchema = typeof GrpcGatewayRouteMatchSchema.infer

export const GrpcGatewayRouteSchema = type({
  action: type(GrpcGatewayRouteActionSchema).and(
    type('unknown').describe(
      'An object that represents the action to take if a match is determined.',
    ),
  ),
  match: type(GrpcGatewayRouteMatchSchema).and(
    type('unknown').describe(
      'An object that represents the criteria for determining a request match.',
    ),
  ),
}).describe('An object that represents a gRPC gateway route.')

export type GrpcGatewayRouteSchema = typeof GrpcGatewayRouteSchema.infer

export const HttpPathExactSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HttpPathExactSchema = typeof HttpPathExactSchema.infer

export const HttpGatewayRoutePathRewriteSchema = type({
  'exact?': type(HttpPathExactSchema).and(type('unknown').describe('The exact path to rewrite.')),
}).describe('An object that represents the path to rewrite.')

export type HttpGatewayRoutePathRewriteSchema = typeof HttpGatewayRoutePathRewriteSchema.infer

export const HttpGatewayRoutePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HttpGatewayRoutePrefixSchema = typeof HttpGatewayRoutePrefixSchema.infer

export const HttpGatewayRoutePrefixRewriteSchema = type({
  'defaultPrefix?': type(DefaultGatewayRouteRewriteSchema).and(
    type('unknown').describe(
      'The default prefix used to replace the incoming route prefix when rewritten.',
    ),
  ),
  'value?': type(HttpGatewayRoutePrefixSchema).and(
    type('unknown').describe('The value used to replace the incoming route prefix when rewritten.'),
  ),
}).describe('An object representing the beginning characters of the route to rewrite.')

export type HttpGatewayRoutePrefixRewriteSchema = typeof HttpGatewayRoutePrefixRewriteSchema.infer

export const HttpGatewayRouteRewriteSchema = type({
  'hostname?': type(GatewayRouteHostnameRewriteSchema).and(
    type('unknown').describe('The host name to rewrite.'),
  ),
  'path?': type(HttpGatewayRoutePathRewriteSchema).and(
    type('unknown').describe('The path to rewrite.'),
  ),
  'prefix?': type(HttpGatewayRoutePrefixRewriteSchema).and(
    type('unknown').describe('The specified beginning characters to rewrite.'),
  ),
}).describe('An object representing the gateway route to rewrite.')

export type HttpGatewayRouteRewriteSchema = typeof HttpGatewayRouteRewriteSchema.infer

export const HttpGatewayRouteActionSchema = type({
  'rewrite?': type(HttpGatewayRouteRewriteSchema).and(
    type('unknown').describe('The gateway route action to rewrite.'),
  ),
  target: type(GatewayRouteTargetSchema).and(
    type('unknown').describe(
      'An object that represents the target that traffic is routed to when a request matches the gateway route.',
    ),
  ),
}).describe('An object that represents the action to take if a match is determined.')

export type HttpGatewayRouteActionSchema = typeof HttpGatewayRouteActionSchema.infer

export const HeaderMatchMethodSchema = type({
  'exact?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The value sent by the client must match the specified value exactly.',
    ),
  ),
  'prefix?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The value sent by the client must begin with the specified characters.',
    ),
  ),
  'range?': type(MatchRangeSchema).and(
    type('unknown').describe('An object that represents the range of values to match on.'),
  ),
  'regex?': type(HeaderMatchSchema).and(
    type('unknown').describe('The value sent by the client must include the specified characters.'),
  ),
  'suffix?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The value sent by the client must end with the specified characters.',
    ),
  ),
}).describe(
  'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
)

export type HeaderMatchMethodSchema = typeof HeaderMatchMethodSchema.infer

export const HttpGatewayRouteHeaderSchema = type({
  'invert?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
    ),
  ),
  'match?': type(HeaderMatchMethodSchema).and(
    type('unknown').describe(
      'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
    ),
  ),
  name: type(HeaderNameSchema).and(
    type('unknown').describe(
      'A name for the HTTP header in the gateway route that will be matched on.',
    ),
  ),
}).describe('An object that represents the HTTP header in the gateway route.')

export type HttpGatewayRouteHeaderSchema = typeof HttpGatewayRouteHeaderSchema.infer

export const HttpGatewayRouteHeadersSchema = type(type(HttpGatewayRouteHeaderSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type HttpGatewayRouteHeadersSchema = typeof HttpGatewayRouteHeadersSchema.infer

export const HttpMethodSchema = type(
  "'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'CONNECT' | 'OPTIONS' | 'TRACE' | 'PATCH'",
)

export type HttpMethodSchema = typeof HttpMethodSchema.infer

export const HttpPathRegexSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HttpPathRegexSchema = typeof HttpPathRegexSchema.infer

export const HttpPathMatchSchema = type({
  'exact?': type(HttpPathExactSchema).and(type('unknown').describe('The exact path to match on.')),
  'regex?': type(HttpPathRegexSchema).and(
    type('unknown').describe('The regex used to match the path.'),
  ),
}).describe('An object representing the path to match in the request.')

export type HttpPathMatchSchema = typeof HttpPathMatchSchema.infer

export const QueryParameterMatchSchema = type({
  'exact?': type(StringSchema).and(
    type('unknown').describe('The exact query parameter to match on.'),
  ),
}).describe('An object representing the query parameter to match.')

export type QueryParameterMatchSchema = typeof QueryParameterMatchSchema.infer

export const QueryParameterNameSchema = type('string')

export type QueryParameterNameSchema = typeof QueryParameterNameSchema.infer

export const HttpQueryParameterSchema = type({
  'match?': type(QueryParameterMatchSchema).and(
    type('unknown').describe('The query parameter to match on.'),
  ),
  name: type(QueryParameterNameSchema).and(
    type('unknown').describe('A name for the query parameter that will be matched on.'),
  ),
}).describe('An object that represents the query parameter in the request.')

export type HttpQueryParameterSchema = typeof HttpQueryParameterSchema.infer

export const HttpQueryParametersSchema = type(type(HttpQueryParameterSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type HttpQueryParametersSchema = typeof HttpQueryParametersSchema.infer

export const HttpGatewayRouteMatchSchema = type({
  'headers?': type(HttpGatewayRouteHeadersSchema).and(
    type('unknown').describe('The client request headers to match on.'),
  ),
  'hostname?': type(GatewayRouteHostnameMatchSchema).and(
    type('unknown').describe('The host name to match on.'),
  ),
  'method?': type(HttpMethodSchema).and(type('unknown').describe('The method to match on.')),
  'path?': type(HttpPathMatchSchema).and(type('unknown').describe('The path to match on.')),
  'port?': type(ListenerPortSchema).and(type('unknown').describe('The port number to match on.')),
  'prefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
    ),
  ),
  'queryParameters?': type(HttpQueryParametersSchema).and(
    type('unknown').describe('The query parameter to match on.'),
  ),
}).describe('An object that represents the criteria for determining a request match.')

export type HttpGatewayRouteMatchSchema = typeof HttpGatewayRouteMatchSchema.infer

export const HttpGatewayRouteSchema = type({
  action: type(HttpGatewayRouteActionSchema).and(
    type('unknown').describe(
      'An object that represents the action to take if a match is determined.',
    ),
  ),
  match: type(HttpGatewayRouteMatchSchema).and(
    type('unknown').describe(
      'An object that represents the criteria for determining a request match.',
    ),
  ),
}).describe('An object that represents an HTTP gateway route.')

export type HttpGatewayRouteSchema = typeof HttpGatewayRouteSchema.infer

export const GatewayRoutePrioritySchema = type('number.integer >= 0 & number.integer <= 1000')

export type GatewayRoutePrioritySchema = typeof GatewayRoutePrioritySchema.infer

export const GatewayRouteSpecSchema = type({
  'grpcRoute?': type(GrpcGatewayRouteSchema).and(
    type('unknown').describe(
      'An object that represents the specification of a gRPC gateway route.',
    ),
  ),
  'http2Route?': type(HttpGatewayRouteSchema).and(
    type('unknown').describe(
      'An object that represents the specification of an HTTP/2 gateway route.',
    ),
  ),
  'httpRoute?': type(HttpGatewayRouteSchema).and(
    type('unknown').describe(
      'An object that represents the specification of an HTTP gateway route.',
    ),
  ),
  'priority?': type(GatewayRoutePrioritySchema).and(
    type('unknown').describe('The ordering of the gateway routes spec.'),
  ),
}).describe(
  'An object that represents a gateway route specification. Specify one gateway route type.',
)

export type GatewayRouteSpecSchema = typeof GatewayRouteSpecSchema.infer

export const GatewayRouteStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type GatewayRouteStatusCodeSchema = typeof GatewayRouteStatusCodeSchema.infer

export const GatewayRouteStatusSchema = type({
  status: type(GatewayRouteStatusCodeSchema).and(
    type('unknown').describe('The current status for the gateway route.'),
  ),
}).describe('An object that represents the current status of a gateway route.')

export type GatewayRouteStatusSchema = typeof GatewayRouteStatusSchema.infer

export const GatewayRouteDataSchema = type({
  gatewayRouteName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the gateway route.'),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the resource resides in. '),
  ),
  metadata: ResourceMetadataSchema,
  spec: type(GatewayRouteSpecSchema).and(
    type('unknown').describe('The specifications of the gateway route.'),
  ),
  status: type(GatewayRouteStatusSchema).and(
    type('unknown').describe('The status of the gateway route.'),
  ),
  virtualGatewayName: type(ResourceNameSchema).and(
    type('unknown').describe('The virtual gateway that the gateway route is associated with.'),
  ),
}).describe('An object that represents a gateway route returned by a describe operation.')

export type GatewayRouteDataSchema = typeof GatewayRouteDataSchema.infer

export const CreateGatewayRouteOutputSchema = type({
  gatewayRoute: type(GatewayRouteDataSchema).and(
    type('unknown').describe(
      'The full description of your gateway route following the create call.',
    ),
  ),
})

export type CreateGatewayRouteOutputSchema = typeof CreateGatewayRouteOutputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagRefSchema = type({
  key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
    ),
  ),
  value: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  'Optional metadata that you apply to a resource to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
)

export type TagRefSchema = typeof TagRefSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorExceptionSchema = typeof InternalServerErrorExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const EgressFilterTypeSchema = type("'ALLOW_ALL' | 'DROP_ALL'")

export type EgressFilterTypeSchema = typeof EgressFilterTypeSchema.infer

export const EgressFilterSchema = type({
  type: type(EgressFilterTypeSchema).and(
    type('unknown').describe(
      'The egress filter type. By default, the type is <code>DROP_ALL</code>, which allows egress only from virtual nodes to other defined resources in the service mesh (and any traffic to <code>*.amazonaws.com</code> for Amazon Web Services API calls). You can set the egress filter type to <code>ALLOW_ALL</code> to allow egress to any endpoint inside or outside of the service mesh.',
    ),
  ),
}).describe('An object that represents the egress filter rules for a service mesh.')

export type EgressFilterSchema = typeof EgressFilterSchema.infer

export const IpPreferenceSchema = type(
  "'IPv6_PREFERRED' | 'IPv4_PREFERRED' | 'IPv4_ONLY' | 'IPv6_ONLY'",
)

export type IpPreferenceSchema = typeof IpPreferenceSchema.infer

export const MeshServiceDiscoverySchema = type({
  'ipPreference?': type(IpPreferenceSchema).and(
    type('unknown').describe('The IP version to use to control traffic within the mesh.'),
  ),
}).describe('An object that represents the service discovery information for a service mesh.')

export type MeshServiceDiscoverySchema = typeof MeshServiceDiscoverySchema.infer

export const MeshSpecSchema = type({
  'egressFilter?': type(EgressFilterSchema).and(
    type('unknown').describe('The egress filter rules for the service mesh.'),
  ),
  'serviceDiscovery?': MeshServiceDiscoverySchema,
}).describe('An object that represents the specification of a service mesh.')

export type MeshSpecSchema = typeof MeshSpecSchema.infer

export const MeshStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type MeshStatusCodeSchema = typeof MeshStatusCodeSchema.infer

export const MeshStatusSchema = type({
  'status?': type(MeshStatusCodeSchema).and(type('unknown').describe('The current mesh status.')),
}).describe('An object that represents the status of a service mesh.')

export type MeshStatusSchema = typeof MeshStatusSchema.infer

export const MeshDataSchema = type({
  meshName: type(ResourceNameSchema).and(type('unknown').describe('The name of the service mesh.')),
  metadata: type(ResourceMetadataSchema).and(
    type('unknown').describe('The associated metadata for the service mesh.'),
  ),
  spec: type(MeshSpecSchema).and(
    type('unknown').describe('The associated specification for the service mesh.'),
  ),
  status: type(MeshStatusSchema).and(type('unknown').describe('The status of the service mesh.')),
}).describe('An object that represents a service mesh returned by a describe operation.')

export type MeshDataSchema = typeof MeshDataSchema.infer

export const CreateMeshOutputSchema = type({
  mesh: type(MeshDataSchema).and(
    type('unknown').describe(
      'The full description of your service mesh following the create call.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateMeshOutputSchema = typeof CreateMeshOutputSchema.infer

export const PercentIntSchema = type('number.integer >= 0 & number.integer <= 100')

export type PercentIntSchema = typeof PercentIntSchema.infer

export const WeightedTargetSchema = type({
  'port?': type(ListenerPortSchema).and(
    type('unknown').describe('The targeted port of the weighted object.'),
  ),
  virtualNode: type(ResourceNameSchema).and(
    type('unknown').describe('The virtual node to associate with the weighted target.'),
  ),
  weight: type(PercentIntSchema).and(
    type('unknown').describe('The relative weight of the weighted target.'),
  ),
}).describe(
  'An object that represents a target and its relative weight. Traffic is distributed across targets according to their relative weight. For example, a weighted target with a relative weight of 50 receives five times as much traffic as one with a relative weight of 10. The total weight for all targets combined must be less than or equal to 100.',
)

export type WeightedTargetSchema = typeof WeightedTargetSchema.infer

export const WeightedTargetsSchema = type(type(WeightedTargetSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type WeightedTargetsSchema = typeof WeightedTargetsSchema.infer

export const GrpcRouteActionSchema = type({
  weightedTargets: type(WeightedTargetsSchema).and(
    type('unknown').describe(
      'An object that represents the targets that traffic is routed to when a request matches the route.',
    ),
  ),
}).describe('An object that represents the action to take if a match is determined.')

export type GrpcRouteActionSchema = typeof GrpcRouteActionSchema.infer

export const GrpcRouteMetadataMatchMethodSchema = type({
  'exact?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The value sent by the client must match the specified value exactly.',
    ),
  ),
  'prefix?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The value sent by the client must begin with the specified characters.',
    ),
  ),
  'range?': type(MatchRangeSchema).and(
    type('unknown').describe('An object that represents the range of values to match on.'),
  ),
  'regex?': type(HeaderMatchSchema).and(
    type('unknown').describe('The value sent by the client must include the specified characters.'),
  ),
  'suffix?': type(HeaderMatchSchema).and(
    type('unknown').describe(
      'The value sent by the client must end with the specified characters.',
    ),
  ),
}).describe('An object that represents the match method. Specify one of the match values.')

export type GrpcRouteMetadataMatchMethodSchema = typeof GrpcRouteMetadataMatchMethodSchema.infer

export const GrpcRouteMetadataSchema = type({
  'invert?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
    ),
  ),
  'match?': type(GrpcRouteMetadataMatchMethodSchema).and(
    type('unknown').describe('An object that represents the data to match from the request.'),
  ),
  name: type(HeaderNameSchema).and(type('unknown').describe('The name of the route.')),
}).describe('An object that represents the match metadata for the route.')

export type GrpcRouteMetadataSchema = typeof GrpcRouteMetadataSchema.infer

export const GrpcRouteMetadataListSchema = type(type(GrpcRouteMetadataSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type GrpcRouteMetadataListSchema = typeof GrpcRouteMetadataListSchema.infer

export const MethodNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type MethodNameSchema = typeof MethodNameSchema.infer

export const GrpcRouteMatchSchema = type({
  'metadata?': type(GrpcRouteMetadataListSchema).and(
    type('unknown').describe('An object that represents the data to match from the request.'),
  ),
  'methodName?': type(MethodNameSchema).and(
    type('unknown').describe(
      'The method name to match from the request. If you specify a name, you must also specify a <code>serviceName</code>.',
    ),
  ),
  'port?': type(ListenerPortSchema).and(type('unknown').describe('The port number to match on.')),
  'serviceName?': type(ServiceNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name for the service to match from the request.',
    ),
  ),
}).describe('An object that represents the criteria for determining a request match.')

export type GrpcRouteMatchSchema = typeof GrpcRouteMatchSchema.infer

export const GrpcRetryPolicyEventSchema = type(
  "'cancelled' | 'deadline-exceeded' | 'internal' | 'resource-exhausted' | 'unavailable'",
)

export type GrpcRetryPolicyEventSchema = typeof GrpcRetryPolicyEventSchema.infer

export const GrpcRetryPolicyEventsSchema = type(type(GrpcRetryPolicyEventSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type GrpcRetryPolicyEventsSchema = typeof GrpcRetryPolicyEventsSchema.infer

export const HttpRetryPolicyEventSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type HttpRetryPolicyEventSchema = typeof HttpRetryPolicyEventSchema.infer

export const HttpRetryPolicyEventsSchema = type(type(HttpRetryPolicyEventSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type HttpRetryPolicyEventsSchema = typeof HttpRetryPolicyEventsSchema.infer

export const MaxRetriesSchema = type('number.integer >= 0')

export type MaxRetriesSchema = typeof MaxRetriesSchema.infer

export const DurationUnitSchema = type("'s' | 'ms'")

export type DurationUnitSchema = typeof DurationUnitSchema.infer

export const DurationValueSchema = type('number.integer >= 0')

export type DurationValueSchema = typeof DurationValueSchema.infer

export const DurationSchema = type({
  'unit?': type(DurationUnitSchema).and(type('unknown').describe('A unit of time.')),
  'value?': type(DurationValueSchema).and(type('unknown').describe('A number of time units.')),
}).describe('An object that represents a duration of time.')

export type DurationSchema = typeof DurationSchema.infer

export const TcpRetryPolicyEventSchema = type("'connection-error'")

export type TcpRetryPolicyEventSchema = typeof TcpRetryPolicyEventSchema.infer

export const TcpRetryPolicyEventsSchema = type(type(TcpRetryPolicyEventSchema).array()).and(
  type('unknown[] == 1'),
)

export type TcpRetryPolicyEventsSchema = typeof TcpRetryPolicyEventsSchema.infer

export const GrpcRetryPolicySchema = type({
  'grpcRetryEvents?': type(GrpcRetryPolicyEventsSchema).and(
    type('unknown').describe('Specify at least one of the valid values.'),
  ),
  'httpRetryEvents?': type(HttpRetryPolicyEventsSchema).and(
    type('unknown').describe(
      '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
    ),
  ),
  maxRetries: type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of retry attempts.'),
  ),
  perRetryTimeout: type(DurationSchema).and(
    type('unknown').describe('The timeout for each retry attempt.'),
  ),
  'tcpRetryEvents?': type(TcpRetryPolicyEventsSchema).and(
    type('unknown').describe(
      'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
    ),
  ),
}).describe(
  'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
)

export type GrpcRetryPolicySchema = typeof GrpcRetryPolicySchema.infer

export const GrpcTimeoutSchema = type({
  'idle?': type(DurationSchema).and(
    type('unknown').describe(
      'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
    ),
  ),
  'perRequest?': type(DurationSchema).and(
    type('unknown').describe(
      'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
    ),
  ),
}).describe('An object that represents types of timeouts. ')

export type GrpcTimeoutSchema = typeof GrpcTimeoutSchema.infer

export const GrpcRouteSchema = type({
  action: type(GrpcRouteActionSchema).and(
    type('unknown').describe(
      'An object that represents the action to take if a match is determined.',
    ),
  ),
  match: type(GrpcRouteMatchSchema).and(
    type('unknown').describe(
      'An object that represents the criteria for determining a request match.',
    ),
  ),
  'retryPolicy?': type(GrpcRetryPolicySchema).and(
    type('unknown').describe('An object that represents a retry policy.'),
  ),
  'timeout?': type(GrpcTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
}).describe('An object that represents a gRPC route type.')

export type GrpcRouteSchema = typeof GrpcRouteSchema.infer

export const HttpRouteActionSchema = type({
  weightedTargets: type(WeightedTargetsSchema).and(
    type('unknown').describe(
      'An object that represents the targets that traffic is routed to when a request matches the route.',
    ),
  ),
}).describe('An object that represents the action to take if a match is determined.')

export type HttpRouteActionSchema = typeof HttpRouteActionSchema.infer

export const HttpRouteHeaderSchema = type({
  'invert?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
    ),
  ),
  'match?': type(HeaderMatchMethodSchema).and(
    type('unknown').describe('The <code>HeaderMatchMethod</code> object.'),
  ),
  name: type(HeaderNameSchema).and(
    type('unknown').describe(
      'A name for the HTTP header in the client request that will be matched on.',
    ),
  ),
}).describe('An object that represents the HTTP header in the request.')

export type HttpRouteHeaderSchema = typeof HttpRouteHeaderSchema.infer

export const HttpRouteHeadersSchema = type(type(HttpRouteHeaderSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type HttpRouteHeadersSchema = typeof HttpRouteHeadersSchema.infer

export const HttpSchemeSchema = type("'http' | 'https'")

export type HttpSchemeSchema = typeof HttpSchemeSchema.infer

export const HttpRouteMatchSchema = type({
  'headers?': type(HttpRouteHeadersSchema).and(
    type('unknown').describe('The client request headers to match on.'),
  ),
  'method?': type(HttpMethodSchema).and(
    type('unknown').describe('The client request method to match on. Specify only one.'),
  ),
  'path?': type(HttpPathMatchSchema).and(
    type('unknown').describe('The client request path to match on.'),
  ),
  'port?': type(ListenerPortSchema).and(type('unknown').describe('The port number to match on.')),
  'prefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
    ),
  ),
  'queryParameters?': type(HttpQueryParametersSchema).and(
    type('unknown').describe('The client request query parameters to match on.'),
  ),
  'scheme?': type(HttpSchemeSchema).and(
    type('unknown').describe(
      'The client request scheme to match on. Specify only one. Applicable only for HTTP2 routes.',
    ),
  ),
}).describe(
  'An object that represents the requirements for a route to match HTTP requests for a virtual router.',
)

export type HttpRouteMatchSchema = typeof HttpRouteMatchSchema.infer

export const HttpRetryPolicySchema = type({
  'httpRetryEvents?': type(HttpRetryPolicyEventsSchema).and(
    type('unknown').describe(
      '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
    ),
  ),
  maxRetries: type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of retry attempts.'),
  ),
  perRetryTimeout: type(DurationSchema).and(
    type('unknown').describe('The timeout for each retry attempt.'),
  ),
  'tcpRetryEvents?': type(TcpRetryPolicyEventsSchema).and(
    type('unknown').describe(
      'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
    ),
  ),
}).describe(
  'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
)

export type HttpRetryPolicySchema = typeof HttpRetryPolicySchema.infer

export const HttpTimeoutSchema = type({
  'idle?': type(DurationSchema).and(
    type('unknown').describe(
      'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
    ),
  ),
  'perRequest?': type(DurationSchema).and(
    type('unknown').describe(
      'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
    ),
  ),
}).describe('An object that represents types of timeouts. ')

export type HttpTimeoutSchema = typeof HttpTimeoutSchema.infer

export const HttpRouteSchema = type({
  action: type(HttpRouteActionSchema).and(
    type('unknown').describe(
      'An object that represents the action to take if a match is determined.',
    ),
  ),
  match: type(HttpRouteMatchSchema).and(
    type('unknown').describe(
      'An object that represents the criteria for determining a request match.',
    ),
  ),
  'retryPolicy?': type(HttpRetryPolicySchema).and(
    type('unknown').describe('An object that represents a retry policy.'),
  ),
  'timeout?': type(HttpTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
}).describe('An object that represents an HTTP or HTTP/2 route type.')

export type HttpRouteSchema = typeof HttpRouteSchema.infer

export const RoutePrioritySchema = type('number.integer >= 0 & number.integer <= 1000')

export type RoutePrioritySchema = typeof RoutePrioritySchema.infer

export const TcpRouteActionSchema = type({
  weightedTargets: type(WeightedTargetsSchema).and(
    type('unknown').describe(
      'An object that represents the targets that traffic is routed to when a request matches the route.',
    ),
  ),
}).describe('An object that represents the action to take if a match is determined.')

export type TcpRouteActionSchema = typeof TcpRouteActionSchema.infer

export const TcpRouteMatchSchema = type({
  'port?': type(ListenerPortSchema).and(type('unknown').describe('The port number to match on.')),
}).describe('An object representing the TCP route to match.')

export type TcpRouteMatchSchema = typeof TcpRouteMatchSchema.infer

export const TcpTimeoutSchema = type({
  'idle?': type(DurationSchema).and(
    type('unknown').describe(
      'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
    ),
  ),
}).describe('An object that represents types of timeouts. ')

export type TcpTimeoutSchema = typeof TcpTimeoutSchema.infer

export const TcpRouteSchema = type({
  action: type(TcpRouteActionSchema).and(
    type('unknown').describe('The action to take if a match is determined.'),
  ),
  'match?': type(TcpRouteMatchSchema).and(
    type('unknown').describe(
      'An object that represents the criteria for determining a request match.',
    ),
  ),
  'timeout?': type(TcpTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
}).describe('An object that represents a TCP route type.')

export type TcpRouteSchema = typeof TcpRouteSchema.infer

export const RouteSpecSchema = type({
  'grpcRoute?': type(GrpcRouteSchema).and(
    type('unknown').describe('An object that represents the specification of a gRPC route.'),
  ),
  'http2Route?': type(HttpRouteSchema).and(
    type('unknown').describe('An object that represents the specification of an HTTP/2 route.'),
  ),
  'httpRoute?': type(HttpRouteSchema).and(
    type('unknown').describe('An object that represents the specification of an HTTP route.'),
  ),
  'priority?': type(RoutePrioritySchema).and(
    type('unknown').describe(
      'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
    ),
  ),
  'tcpRoute?': type(TcpRouteSchema).and(
    type('unknown').describe('An object that represents the specification of a TCP route.'),
  ),
}).describe('An object that represents a route specification. Specify one route type.')

export type RouteSpecSchema = typeof RouteSpecSchema.infer

export const RouteStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type RouteStatusCodeSchema = typeof RouteStatusCodeSchema.infer

export const RouteStatusSchema = type({
  status: type(RouteStatusCodeSchema).and(
    type('unknown').describe('The current status for the route.'),
  ),
}).describe('An object that represents the current status of a route.')

export type RouteStatusSchema = typeof RouteStatusSchema.infer

export const RouteDataSchema = type({
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the route resides in.'),
  ),
  metadata: type(ResourceMetadataSchema).and(
    type('unknown').describe('The associated metadata for the route.'),
  ),
  routeName: type(ResourceNameSchema).and(type('unknown').describe('The name of the route.')),
  spec: type(RouteSpecSchema).and(type('unknown').describe('The specifications of the route.')),
  status: type(RouteStatusSchema).and(type('unknown').describe('The status of the route.')),
  virtualRouterName: type(ResourceNameSchema).and(
    type('unknown').describe('The virtual router that the route is associated with.'),
  ),
}).describe('An object that represents a route returned by a describe operation.')

export type RouteDataSchema = typeof RouteDataSchema.infer

export const CreateRouteOutputSchema = type({
  route: type(RouteDataSchema).and(
    type('unknown').describe('The full description of your mesh following the create call.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateRouteOutputSchema = typeof CreateRouteOutputSchema.infer

export const FilePathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FilePathSchema = typeof FilePathSchema.infer

export const VirtualGatewayListenerTlsFileCertificateSchema = type({
  certificateChain: type(FilePathSchema).and(
    type('unknown').describe('The certificate chain for the certificate.'),
  ),
  privateKey: type(FilePathSchema).and(
    type('unknown').describe(
      'The private key for a certificate stored on the file system of the mesh endpoint that the proxy is running on.',
    ),
  ),
}).describe(
  'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
)

export type VirtualGatewayListenerTlsFileCertificateSchema =
  typeof VirtualGatewayListenerTlsFileCertificateSchema.infer

export const VirtualGatewaySdsSecretNameSchema = type('string')

export type VirtualGatewaySdsSecretNameSchema = typeof VirtualGatewaySdsSecretNameSchema.infer

export const VirtualGatewayListenerTlsSdsCertificateSchema = type({
  secretName: type(VirtualGatewaySdsSecretNameSchema).and(
    type('unknown').describe(
      'A reference to an object that represents the name of the secret secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
    ),
  ),
}).describe(
  'An object that represents the virtual gateway\'s listener\'s Secret Discovery Service certificate.The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh<a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info. ',
)

export type VirtualGatewayListenerTlsSdsCertificateSchema =
  typeof VirtualGatewayListenerTlsSdsCertificateSchema.infer

export const VirtualGatewayClientTlsCertificateSchema = type({
  'file?': type(VirtualGatewayListenerTlsFileCertificateSchema).and(
    type('unknown').describe(
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html"> Transport Layer Security (TLS) </a>.',
    ),
  ),
  'sds?': type(VirtualGatewayListenerTlsSdsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a virtual gateway's client's Secret Discovery Service certificate.",
    ),
  ),
}).describe(
  "An object that represents the virtual gateway's client's Transport Layer Security (TLS) certificate.",
)

export type VirtualGatewayClientTlsCertificateSchema =
  typeof VirtualGatewayClientTlsCertificateSchema.infer

export const PortNumberSchema = type('number.integer >= 1 & number.integer <= 65535')

export type PortNumberSchema = typeof PortNumberSchema.infer

export const PortSetSchema = type(PortNumberSchema).array()

export type PortSetSchema = typeof PortSetSchema.infer

export const SubjectAlternativeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

export type SubjectAlternativeNameSchema = typeof SubjectAlternativeNameSchema.infer

export const SubjectAlternativeNameListSchema = type(SubjectAlternativeNameSchema).array()

export type SubjectAlternativeNameListSchema = typeof SubjectAlternativeNameListSchema.infer

export const SubjectAlternativeNameMatchersSchema = type({
  exact: type(SubjectAlternativeNameListSchema).and(
    type('unknown').describe('The values sent must match the specified values exactly.'),
  ),
}).describe(
  'An object that represents the methods by which a subject alternative name on a peer Transport Layer Security (TLS) certificate can be matched.',
)

export type SubjectAlternativeNameMatchersSchema = typeof SubjectAlternativeNameMatchersSchema.infer

export const SubjectAlternativeNamesSchema = type({
  match: type(SubjectAlternativeNameMatchersSchema).and(
    type('unknown').describe(
      'An object that represents the criteria for determining a SANs match.',
    ),
  ),
}).describe('An object that represents the subject alternative names secured by the certificate.')

export type SubjectAlternativeNamesSchema = typeof SubjectAlternativeNamesSchema.infer

export const VirtualGatewayCertificateAuthorityArnsSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 3'),
)

export type VirtualGatewayCertificateAuthorityArnsSchema =
  typeof VirtualGatewayCertificateAuthorityArnsSchema.infer

export const VirtualGatewayTlsValidationContextAcmTrustSchema = type({
  certificateAuthorityArns: type(VirtualGatewayCertificateAuthorityArnsSchema).and(
    type('unknown').describe('One or more ACM Amazon Resource Name (ARN)s.'),
  ),
}).describe(
  'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
)

export type VirtualGatewayTlsValidationContextAcmTrustSchema =
  typeof VirtualGatewayTlsValidationContextAcmTrustSchema.infer

export const VirtualGatewayTlsValidationContextFileTrustSchema = type({
  certificateChain: type(FilePathSchema).and(
    type('unknown').describe(
      'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
    ),
  ),
}).describe(
  'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
)

export type VirtualGatewayTlsValidationContextFileTrustSchema =
  typeof VirtualGatewayTlsValidationContextFileTrustSchema.infer

export const VirtualGatewayTlsValidationContextSdsTrustSchema = type({
  secretName: type(VirtualGatewaySdsSecretNameSchema).and(
    type('unknown').describe(
      "A reference to an object that represents the name of the secret for a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
    ),
  ),
}).describe(
  'An object that represents a virtual gateway\'s listener\'s Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
)

export type VirtualGatewayTlsValidationContextSdsTrustSchema =
  typeof VirtualGatewayTlsValidationContextSdsTrustSchema.infer

export const VirtualGatewayTlsValidationContextTrustSchema = type({
  'acm?': type(VirtualGatewayTlsValidationContextAcmTrustSchema).and(
    type('unknown').describe(
      'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
    ),
  ),
  'file?': type(VirtualGatewayTlsValidationContextFileTrustSchema).and(
    type('unknown').describe(
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
    ),
  ),
  'sds?': type(VirtualGatewayTlsValidationContextSdsTrustSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
    ),
  ),
}).describe('An object that represents a Transport Layer Security (TLS) validation context trust.')

export type VirtualGatewayTlsValidationContextTrustSchema =
  typeof VirtualGatewayTlsValidationContextTrustSchema.infer

export const VirtualGatewayTlsValidationContextSchema = type({
  'subjectAlternativeNames?': type(SubjectAlternativeNamesSchema).and(
    type('unknown').describe(
      "A reference to an object that represents the SANs for a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
    ),
  ),
  trust: type(VirtualGatewayTlsValidationContextTrustSchema).and(
    type('unknown').describe(
      'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
    ),
  ),
}).describe('An object that represents a Transport Layer Security (TLS) validation context.')

export type VirtualGatewayTlsValidationContextSchema =
  typeof VirtualGatewayTlsValidationContextSchema.infer

export const VirtualGatewayClientPolicyTlsSchema = type({
  'certificate?': type(VirtualGatewayClientTlsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a virtual gateway's client's Transport Layer Security (TLS) certificate.",
    ),
  ),
  'enforce?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
    ),
  ),
  'ports?': type(PortSetSchema).and(
    type('unknown').describe('One or more ports that the policy is enforced for.'),
  ),
  validation: type(VirtualGatewayTlsValidationContextSchema).and(
    type('unknown').describe(
      'A reference to an object that represents a Transport Layer Security (TLS) validation context.',
    ),
  ),
}).describe('An object that represents a Transport Layer Security (TLS) client policy.')

export type VirtualGatewayClientPolicyTlsSchema = typeof VirtualGatewayClientPolicyTlsSchema.infer

export const VirtualGatewayClientPolicySchema = type({
  'tls?': type(VirtualGatewayClientPolicyTlsSchema).and(
    type('unknown').describe(
      'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
    ),
  ),
}).describe('An object that represents a client policy.')

export type VirtualGatewayClientPolicySchema = typeof VirtualGatewayClientPolicySchema.infer

export const VirtualGatewayBackendDefaultsSchema = type({
  'clientPolicy?': type(VirtualGatewayClientPolicySchema).and(
    type('unknown').describe('A reference to an object that represents a client policy.'),
  ),
}).describe('An object that represents the default properties for a backend.')

export type VirtualGatewayBackendDefaultsSchema = typeof VirtualGatewayBackendDefaultsSchema.infer

export const MaxRequestsSchema = type('number.integer >= 1')

export type MaxRequestsSchema = typeof MaxRequestsSchema.infer

export const VirtualGatewayGrpcConnectionPoolSchema = type({
  maxRequests: type(MaxRequestsSchema).and(
    type('unknown').describe(
      'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualGatewayGrpcConnectionPoolSchema =
  typeof VirtualGatewayGrpcConnectionPoolSchema.infer

export const MaxConnectionsSchema = type('number.integer >= 1')

export type MaxConnectionsSchema = typeof MaxConnectionsSchema.infer

export const MaxPendingRequestsSchema = type('number.integer >= 1')

export type MaxPendingRequestsSchema = typeof MaxPendingRequestsSchema.infer

export const VirtualGatewayHttpConnectionPoolSchema = type({
  maxConnections: type(MaxConnectionsSchema).and(
    type('unknown').describe(
      'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
    ),
  ),
  'maxPendingRequests?': type(MaxPendingRequestsSchema).and(
    type('unknown').describe(
      'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualGatewayHttpConnectionPoolSchema =
  typeof VirtualGatewayHttpConnectionPoolSchema.infer

export const VirtualGatewayHttp2ConnectionPoolSchema = type({
  maxRequests: type(MaxRequestsSchema).and(
    type('unknown').describe(
      'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualGatewayHttp2ConnectionPoolSchema =
  typeof VirtualGatewayHttp2ConnectionPoolSchema.infer

export const VirtualGatewayConnectionPoolSchema = type({
  'grpc?': type(VirtualGatewayGrpcConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool. '),
  ),
  'http?': type(VirtualGatewayHttpConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool.'),
  ),
  'http2?': type(VirtualGatewayHttp2ConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool.'),
  ),
}).describe(
  '<p>An object that represents the type of virtual gateway connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p>',
)

export type VirtualGatewayConnectionPoolSchema = typeof VirtualGatewayConnectionPoolSchema.infer

export const VirtualGatewayHealthCheckThresholdSchema = type(
  'number.integer >= 2 & number.integer <= 10',
)

export type VirtualGatewayHealthCheckThresholdSchema =
  typeof VirtualGatewayHealthCheckThresholdSchema.infer

export const VirtualGatewayHealthCheckIntervalMillisSchema = type(
  'number.integer >= 5000 & number.integer <= 300000',
)

export type VirtualGatewayHealthCheckIntervalMillisSchema =
  typeof VirtualGatewayHealthCheckIntervalMillisSchema.infer

export const VirtualGatewayPortProtocolSchema = type("'http' | 'http2' | 'grpc'")

export type VirtualGatewayPortProtocolSchema = typeof VirtualGatewayPortProtocolSchema.infer

export const VirtualGatewayHealthCheckTimeoutMillisSchema = type(
  'number.integer >= 2000 & number.integer <= 60000',
)

export type VirtualGatewayHealthCheckTimeoutMillisSchema =
  typeof VirtualGatewayHealthCheckTimeoutMillisSchema.infer

export const VirtualGatewayHealthCheckPolicySchema = type({
  healthyThreshold: type(VirtualGatewayHealthCheckThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive successful health checks that must occur before declaring the listener healthy.',
    ),
  ),
  intervalMillis: type(VirtualGatewayHealthCheckIntervalMillisSchema).and(
    type('unknown').describe(
      'The time period in milliseconds between each health check execution.',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(
      'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
    ),
  ),
  'port?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
    ),
  ),
  protocol: type(VirtualGatewayPortProtocolSchema).and(
    type('unknown').describe(
      'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
    ),
  ),
  timeoutMillis: type(VirtualGatewayHealthCheckTimeoutMillisSchema).and(
    type('unknown').describe(
      'The amount of time to wait when receiving a response from the health check, in milliseconds.',
    ),
  ),
  unhealthyThreshold: type(VirtualGatewayHealthCheckThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive failed health checks that must occur before declaring a virtual gateway unhealthy.',
    ),
  ),
}).describe("An object that represents the health check policy for a virtual gateway's listener.")

export type VirtualGatewayHealthCheckPolicySchema =
  typeof VirtualGatewayHealthCheckPolicySchema.infer

export const VirtualGatewayPortMappingSchema = type({
  port: type(PortNumberSchema).and(
    type('unknown').describe('The port used for the port mapping. Specify one protocol.'),
  ),
  protocol: type(VirtualGatewayPortProtocolSchema).and(
    type('unknown').describe('The protocol used for the port mapping.'),
  ),
}).describe('An object that represents a port mapping.')

export type VirtualGatewayPortMappingSchema = typeof VirtualGatewayPortMappingSchema.infer

export const VirtualGatewayListenerTlsAcmCertificateSchema = type({
  certificateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
    ),
  ),
}).describe('An object that represents an Certificate Manager certificate.')

export type VirtualGatewayListenerTlsAcmCertificateSchema =
  typeof VirtualGatewayListenerTlsAcmCertificateSchema.infer

export const VirtualGatewayListenerTlsCertificateSchema = type({
  'acm?': type(VirtualGatewayListenerTlsAcmCertificateSchema).and(
    type('unknown').describe(
      'A reference to an object that represents an Certificate Manager certificate.',
    ),
  ),
  'file?': type(VirtualGatewayListenerTlsFileCertificateSchema).and(
    type('unknown').describe('A reference to an object that represents a local file certificate.'),
  ),
  'sds?': type(VirtualGatewayListenerTlsSdsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a virtual gateway's listener's Secret Discovery Service certificate.",
    ),
  ),
}).describe("An object that represents a listener's Transport Layer Security (TLS) certificate.")

export type VirtualGatewayListenerTlsCertificateSchema =
  typeof VirtualGatewayListenerTlsCertificateSchema.infer

export const VirtualGatewayListenerTlsModeSchema = type("'STRICT' | 'PERMISSIVE' | 'DISABLED'")

export type VirtualGatewayListenerTlsModeSchema = typeof VirtualGatewayListenerTlsModeSchema.infer

export const VirtualGatewayListenerTlsValidationContextTrustSchema = type({
  'file?': type(VirtualGatewayTlsValidationContextFileTrustSchema).and(
    type('unknown').describe(
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
    ),
  ),
  'sds?': type(VirtualGatewayTlsValidationContextSdsTrustSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
    ),
  ),
}).describe(
  "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context trust.",
)

export type VirtualGatewayListenerTlsValidationContextTrustSchema =
  typeof VirtualGatewayListenerTlsValidationContextTrustSchema.infer

export const VirtualGatewayListenerTlsValidationContextSchema = type({
  'subjectAlternativeNames?': type(SubjectAlternativeNamesSchema).and(
    type('unknown').describe(
      "A reference to an object that represents the SANs for a virtual gateway listener's Transport Layer Security (TLS) validation context.",
    ),
  ),
  trust: type(VirtualGatewayListenerTlsValidationContextTrustSchema).and(
    type('unknown').describe(
      'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
    ),
  ),
}).describe(
  "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
)

export type VirtualGatewayListenerTlsValidationContextSchema =
  typeof VirtualGatewayListenerTlsValidationContextSchema.infer

export const VirtualGatewayListenerTlsSchema = type({
  certificate: type(VirtualGatewayListenerTlsCertificateSchema).and(
    type('unknown').describe(
      'An object that represents a Transport Layer Security (TLS) certificate.',
    ),
  ),
  mode: type(VirtualGatewayListenerTlsModeSchema).and(
    type('unknown').describe(
      '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
    ),
  ),
  'validation?': type(VirtualGatewayListenerTlsValidationContextSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
    ),
  ),
}).describe(
  'An object that represents the Transport Layer Security (TLS) properties for a listener.',
)

export type VirtualGatewayListenerTlsSchema = typeof VirtualGatewayListenerTlsSchema.infer

export const VirtualGatewayListenerSchema = type({
  'connectionPool?': type(VirtualGatewayConnectionPoolSchema).and(
    type('unknown').describe('The connection pool information for the virtual gateway listener.'),
  ),
  'healthCheck?': type(VirtualGatewayHealthCheckPolicySchema).and(
    type('unknown').describe('The health check information for the listener.'),
  ),
  portMapping: type(VirtualGatewayPortMappingSchema).and(
    type('unknown').describe('The port mapping information for the listener.'),
  ),
  'tls?': type(VirtualGatewayListenerTlsSchema).and(
    type('unknown').describe(
      'A reference to an object that represents the Transport Layer Security (TLS) properties for the listener.',
    ),
  ),
}).describe('An object that represents a listener for a virtual gateway.')

export type VirtualGatewayListenerSchema = typeof VirtualGatewayListenerSchema.infer

export const VirtualGatewayListenersSchema = type(VirtualGatewayListenerSchema).array()

export type VirtualGatewayListenersSchema = typeof VirtualGatewayListenersSchema.infer

export const JsonKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type JsonKeySchema = typeof JsonKeySchema.infer

export const JsonValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type JsonValueSchema = typeof JsonValueSchema.infer

export const JsonFormatRefSchema = type({
  key: type(JsonKeySchema).and(type('unknown').describe('The specified key for the JSON.')),
  value: type(JsonValueSchema).and(type('unknown').describe('The specified value for the JSON.')),
}).describe('An object that represents the key value pairs for the JSON.')

export type JsonFormatRefSchema = typeof JsonFormatRefSchema.infer

export const JsonFormatSchema = type(JsonFormatRefSchema).array()

export type JsonFormatSchema = typeof JsonFormatSchema.infer

export const TextFormatSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type TextFormatSchema = typeof TextFormatSchema.infer

export const LoggingFormatSchema = type({
  'json?': type(JsonFormatSchema).and(type('unknown').describe('<p/>')),
  'text?': type(TextFormatSchema).and(type('unknown').describe('<p/>')),
}).describe('An object that represents the format for the logs.')

export type LoggingFormatSchema = typeof LoggingFormatSchema.infer

export const VirtualGatewayFileAccessLogSchema = type({
  'format?': type(LoggingFormatSchema).and(
    type('unknown').describe(
      'The specified format for the virtual gateway access logs. It can be either <code>json_format</code> or <code>text_format</code>.',
    ),
  ),
  path: type(FilePathSchema).and(
    type('unknown').describe(
      "The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.",
    ),
  ),
}).describe('An object that represents an access log file.')

export type VirtualGatewayFileAccessLogSchema = typeof VirtualGatewayFileAccessLogSchema.infer

export const VirtualGatewayAccessLogSchema = type({
  'file?': type(VirtualGatewayFileAccessLogSchema).and(
    type('unknown').describe('The file object to send virtual gateway access logs to.'),
  ),
}).describe('The access log configuration for a virtual gateway.')

export type VirtualGatewayAccessLogSchema = typeof VirtualGatewayAccessLogSchema.infer

export const VirtualGatewayLoggingSchema = type({
  'accessLog?': type(VirtualGatewayAccessLogSchema).and(
    type('unknown').describe('The access log configuration.'),
  ),
}).describe('An object that represents logging information.')

export type VirtualGatewayLoggingSchema = typeof VirtualGatewayLoggingSchema.infer

export const VirtualGatewaySpecSchema = type({
  'backendDefaults?': type(VirtualGatewayBackendDefaultsSchema).and(
    type('unknown').describe('A reference to an object that represents the defaults for backends.'),
  ),
  listeners: type(VirtualGatewayListenersSchema).and(
    type('unknown').describe(
      'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
    ),
  ),
  'logging?': VirtualGatewayLoggingSchema,
}).describe('An object that represents the specification of a service mesh resource.')

export type VirtualGatewaySpecSchema = typeof VirtualGatewaySpecSchema.infer

export const VirtualGatewayStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type VirtualGatewayStatusCodeSchema = typeof VirtualGatewayStatusCodeSchema.infer

export const VirtualGatewayStatusSchema = type({
  status: type(VirtualGatewayStatusCodeSchema).and(type('unknown').describe('The current status.')),
}).describe('An object that represents the status of the mesh resource.')

export type VirtualGatewayStatusSchema = typeof VirtualGatewayStatusSchema.infer

export const VirtualGatewayDataSchema = type({
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual gateway resides in.'),
  ),
  metadata: ResourceMetadataSchema,
  spec: type(VirtualGatewaySpecSchema).and(
    type('unknown').describe('The specifications of the virtual gateway.'),
  ),
  status: type(VirtualGatewayStatusSchema).and(
    type('unknown').describe('The current status of the virtual gateway.'),
  ),
  virtualGatewayName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual gateway.'),
  ),
}).describe('An object that represents a virtual gateway returned by a describe operation.')

export type VirtualGatewayDataSchema = typeof VirtualGatewayDataSchema.infer

export const CreateVirtualGatewayOutputSchema = type({
  virtualGateway: type(VirtualGatewayDataSchema).and(
    type('unknown').describe(
      'The full description of your virtual gateway following the create call.',
    ),
  ),
})

export type CreateVirtualGatewayOutputSchema = typeof CreateVirtualGatewayOutputSchema.infer

export const ListenerTlsFileCertificateSchema = type({
  certificateChain: type(FilePathSchema).and(
    type('unknown').describe('The certificate chain for the certificate.'),
  ),
  privateKey: type(FilePathSchema).and(
    type('unknown').describe(
      'The private key for a certificate stored on the file system of the virtual node that the proxy is running on.',
    ),
  ),
}).describe(
  'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
)

export type ListenerTlsFileCertificateSchema = typeof ListenerTlsFileCertificateSchema.infer

export const SdsSecretNameSchema = type('string')

export type SdsSecretNameSchema = typeof SdsSecretNameSchema.infer

export const ListenerTlsSdsCertificateSchema = type({
  secretName: type(SdsSecretNameSchema).and(
    type('unknown').describe(
      'A reference to an object that represents the name of the secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
    ),
  ),
}).describe(
  'An object that represents the listener\'s Secret Discovery Service certificate. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
)

export type ListenerTlsSdsCertificateSchema = typeof ListenerTlsSdsCertificateSchema.infer

export const ClientTlsCertificateSchema = type({
  'file?': type(ListenerTlsFileCertificateSchema).and(
    type('unknown').describe(
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">Transport Layer Security (TLS)</a>.',
    ),
  ),
  'sds?': type(ListenerTlsSdsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a client's TLS Secret Discovery Service certificate.",
    ),
  ),
}).describe("An object that represents the client's certificate.")

export type ClientTlsCertificateSchema = typeof ClientTlsCertificateSchema.infer

export const CertificateAuthorityArnsSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 3'),
)

export type CertificateAuthorityArnsSchema = typeof CertificateAuthorityArnsSchema.infer

export const TlsValidationContextAcmTrustSchema = type({
  certificateAuthorityArns: type(CertificateAuthorityArnsSchema).and(
    type('unknown').describe('One or more ACM Amazon Resource Name (ARN)s.'),
  ),
}).describe(
  'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
)

export type TlsValidationContextAcmTrustSchema = typeof TlsValidationContextAcmTrustSchema.infer

export const TlsValidationContextFileTrustSchema = type({
  certificateChain: type(FilePathSchema).and(
    type('unknown').describe(
      'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
    ),
  ),
}).describe(
  'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
)

export type TlsValidationContextFileTrustSchema = typeof TlsValidationContextFileTrustSchema.infer

export const TlsValidationContextSdsTrustSchema = type({
  secretName: type(SdsSecretNameSchema).and(
    type('unknown').describe(
      'A reference to an object that represents the name of the secret for a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
    ),
  ),
}).describe(
  'An object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
)

export type TlsValidationContextSdsTrustSchema = typeof TlsValidationContextSdsTrustSchema.infer

export const TlsValidationContextTrustSchema = type({
  'acm?': type(TlsValidationContextAcmTrustSchema).and(
    type('unknown').describe(
      'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
    ),
  ),
  'file?': type(TlsValidationContextFileTrustSchema).and(
    type('unknown').describe(
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
    ),
  ),
  'sds?': type(TlsValidationContextSdsTrustSchema).and(
    type('unknown').describe(
      'A reference to an object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
    ),
  ),
}).describe('An object that represents a Transport Layer Security (TLS) validation context trust.')

export type TlsValidationContextTrustSchema = typeof TlsValidationContextTrustSchema.infer

export const TlsValidationContextSchema = type({
  'subjectAlternativeNames?': type(SubjectAlternativeNamesSchema).and(
    type('unknown').describe(
      "A reference to an object that represents the SANs for a Transport Layer Security (TLS) validation context. If you don't specify SANs on the <i>terminating</i> mesh endpoint, the Envoy proxy for that node doesn't verify the SAN on a peer client certificate. If you don't specify SANs on the <i>originating</i> mesh endpoint, the SAN on the certificate provided by the terminating endpoint must match the mesh endpoint service discovery configuration. Since SPIRE vended certificates have a SPIFFE ID as a name, you must set the SAN since the name doesn't match the service discovery name.",
    ),
  ),
  trust: type(TlsValidationContextTrustSchema).and(
    type('unknown').describe(
      'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
    ),
  ),
}).describe(
  'An object that represents how the proxy will validate its peer during Transport Layer Security (TLS) negotiation.',
)

export type TlsValidationContextSchema = typeof TlsValidationContextSchema.infer

export const ClientPolicyTlsSchema = type({
  'certificate?': type(ClientTlsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a client's TLS certificate.",
    ),
  ),
  'enforce?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
    ),
  ),
  'ports?': type(PortSetSchema).and(
    type('unknown').describe('One or more ports that the policy is enforced for.'),
  ),
  validation: type(TlsValidationContextSchema).and(
    type('unknown').describe('A reference to an object that represents a TLS validation context.'),
  ),
}).describe(
  'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
)

export type ClientPolicyTlsSchema = typeof ClientPolicyTlsSchema.infer

export const ClientPolicySchema = type({
  'tls?': type(ClientPolicyTlsSchema).and(
    type('unknown').describe(
      'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
    ),
  ),
}).describe('An object that represents a client policy.')

export type ClientPolicySchema = typeof ClientPolicySchema.infer

export const BackendDefaultsSchema = type({
  'clientPolicy?': type(ClientPolicySchema).and(
    type('unknown').describe('A reference to an object that represents a client policy.'),
  ),
}).describe('An object that represents the default properties for a backend.')

export type BackendDefaultsSchema = typeof BackendDefaultsSchema.infer

export const VirtualServiceBackendSchema = type({
  'clientPolicy?': type(ClientPolicySchema).and(
    type('unknown').describe(
      'A reference to an object that represents the client policy for a backend.',
    ),
  ),
  virtualServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual service that is acting as a virtual node backend.',
    ),
  ),
}).describe('An object that represents a virtual service backend for a virtual node.')

export type VirtualServiceBackendSchema = typeof VirtualServiceBackendSchema.infer

export const BackendSchema = type({
  'virtualService?': type(VirtualServiceBackendSchema).and(
    type('unknown').describe('Specifies a virtual service to use as a backend. '),
  ),
}).describe(
  'An object that represents the backends that a virtual node is expected to send outbound traffic to.',
)

export type BackendSchema = typeof BackendSchema.infer

export const BackendsSchema = type(BackendSchema).array()

export type BackendsSchema = typeof BackendsSchema.infer

export const VirtualNodeGrpcConnectionPoolSchema = type({
  maxRequests: type(MaxRequestsSchema).and(
    type('unknown').describe(
      'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualNodeGrpcConnectionPoolSchema = typeof VirtualNodeGrpcConnectionPoolSchema.infer

export const VirtualNodeHttpConnectionPoolSchema = type({
  maxConnections: type(MaxConnectionsSchema).and(
    type('unknown').describe(
      'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
    ),
  ),
  'maxPendingRequests?': type(MaxPendingRequestsSchema).and(
    type('unknown').describe(
      'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualNodeHttpConnectionPoolSchema = typeof VirtualNodeHttpConnectionPoolSchema.infer

export const VirtualNodeHttp2ConnectionPoolSchema = type({
  maxRequests: type(MaxRequestsSchema).and(
    type('unknown').describe(
      'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualNodeHttp2ConnectionPoolSchema = typeof VirtualNodeHttp2ConnectionPoolSchema.infer

export const VirtualNodeTcpConnectionPoolSchema = type({
  maxConnections: type(MaxConnectionsSchema).and(
    type('unknown').describe(
      'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
    ),
  ),
}).describe('An object that represents a type of connection pool.')

export type VirtualNodeTcpConnectionPoolSchema = typeof VirtualNodeTcpConnectionPoolSchema.infer

export const VirtualNodeConnectionPoolSchema = type({
  'grpc?': type(VirtualNodeGrpcConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool.'),
  ),
  'http?': type(VirtualNodeHttpConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool.'),
  ),
  'http2?': type(VirtualNodeHttp2ConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool.'),
  ),
  'tcp?': type(VirtualNodeTcpConnectionPoolSchema).and(
    type('unknown').describe('An object that represents a type of connection pool.'),
  ),
}).describe(
  '<p>An object that represents the type of virtual node connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p> <p/>',
)

export type VirtualNodeConnectionPoolSchema = typeof VirtualNodeConnectionPoolSchema.infer

export const HealthCheckThresholdSchema = type('number.integer >= 2 & number.integer <= 10')

export type HealthCheckThresholdSchema = typeof HealthCheckThresholdSchema.infer

export const HealthCheckIntervalMillisSchema = type(
  'number.integer >= 5000 & number.integer <= 300000',
)

export type HealthCheckIntervalMillisSchema = typeof HealthCheckIntervalMillisSchema.infer

export const PortProtocolSchema = type("'http' | 'tcp' | 'http2' | 'grpc'")

export type PortProtocolSchema = typeof PortProtocolSchema.infer

export const HealthCheckTimeoutMillisSchema = type(
  'number.integer >= 2000 & number.integer <= 60000',
)

export type HealthCheckTimeoutMillisSchema = typeof HealthCheckTimeoutMillisSchema.infer

export const HealthCheckPolicySchema = type({
  healthyThreshold: type(HealthCheckThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive successful health checks that must occur before declaring listener healthy.',
    ),
  ),
  intervalMillis: type(HealthCheckIntervalMillisSchema).and(
    type('unknown').describe(
      'The time period in milliseconds between each health check execution.',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(
      'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
    ),
  ),
  'port?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
    ),
  ),
  protocol: type(PortProtocolSchema).and(
    type('unknown').describe(
      'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
    ),
  ),
  timeoutMillis: type(HealthCheckTimeoutMillisSchema).and(
    type('unknown').describe(
      'The amount of time to wait when receiving a response from the health check, in milliseconds.',
    ),
  ),
  unhealthyThreshold: type(HealthCheckThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive failed health checks that must occur before declaring a virtual node unhealthy. ',
    ),
  ),
}).describe("An object that represents the health check policy for a virtual node's listener.")

export type HealthCheckPolicySchema = typeof HealthCheckPolicySchema.infer

export const OutlierDetectionMaxEjectionPercentSchema = type(
  'number.integer >= 0 & number.integer <= 100',
)

export type OutlierDetectionMaxEjectionPercentSchema =
  typeof OutlierDetectionMaxEjectionPercentSchema.infer

export const OutlierDetectionMaxServerErrorsSchema = type('number.integer >= 1')

export type OutlierDetectionMaxServerErrorsSchema =
  typeof OutlierDetectionMaxServerErrorsSchema.infer

export const OutlierDetectionSchema = type({
  baseEjectionDuration: type(DurationSchema).and(
    type('unknown').describe('The base amount of time for which a host is ejected.'),
  ),
  interval: type(DurationSchema).and(
    type('unknown').describe('The time interval between ejection sweep analysis.'),
  ),
  maxEjectionPercent: type(OutlierDetectionMaxEjectionPercentSchema).and(
    type('unknown').describe(
      'Maximum percentage of hosts in load balancing pool for upstream service that can be ejected. Will eject at least one host regardless of the value.',
    ),
  ),
  maxServerErrors: type(OutlierDetectionMaxServerErrorsSchema).and(
    type('unknown').describe(
      'Number of consecutive <code>5xx</code> errors required for ejection. ',
    ),
  ),
}).describe("An object that represents the outlier detection for a virtual node's listener.")

export type OutlierDetectionSchema = typeof OutlierDetectionSchema.infer

export const PortMappingSchema = type({
  port: type(PortNumberSchema).and(type('unknown').describe('The port used for the port mapping.')),
  protocol: type(PortProtocolSchema).and(
    type('unknown').describe('The protocol used for the port mapping. Specify one protocol.'),
  ),
}).describe('An object that represents a port mapping.')

export type PortMappingSchema = typeof PortMappingSchema.infer

export const ListenerTimeoutSchema = type({
  'grpc?': type(GrpcTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
  'http?': type(HttpTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
  'http2?': type(HttpTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
  'tcp?': type(TcpTimeoutSchema).and(
    type('unknown').describe('An object that represents types of timeouts. '),
  ),
}).describe('An object that represents timeouts for different protocols.')

export type ListenerTimeoutSchema = typeof ListenerTimeoutSchema.infer

export const ListenerTlsAcmCertificateSchema = type({
  certificateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
    ),
  ),
}).describe('An object that represents an Certificate Manager certificate.')

export type ListenerTlsAcmCertificateSchema = typeof ListenerTlsAcmCertificateSchema.infer

export const ListenerTlsCertificateSchema = type({
  'acm?': type(ListenerTlsAcmCertificateSchema).and(
    type('unknown').describe(
      'A reference to an object that represents an Certificate Manager certificate.',
    ),
  ),
  'file?': type(ListenerTlsFileCertificateSchema).and(
    type('unknown').describe('A reference to an object that represents a local file certificate.'),
  ),
  'sds?': type(ListenerTlsSdsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a listener's Secret Discovery Service certificate.",
    ),
  ),
}).describe("An object that represents a listener's Transport Layer Security (TLS) certificate.")

export type ListenerTlsCertificateSchema = typeof ListenerTlsCertificateSchema.infer

export const ListenerTlsModeSchema = type("'STRICT' | 'PERMISSIVE' | 'DISABLED'")

export type ListenerTlsModeSchema = typeof ListenerTlsModeSchema.infer

export const ListenerTlsValidationContextTrustSchema = type({
  'file?': type(TlsValidationContextFileTrustSchema).and(
    type('unknown').describe(
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
    ),
  ),
  'sds?': type(TlsValidationContextSdsTrustSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
    ),
  ),
}).describe(
  "An object that represents a listener's Transport Layer Security (TLS) validation context trust.",
)

export type ListenerTlsValidationContextTrustSchema =
  typeof ListenerTlsValidationContextTrustSchema.infer

export const ListenerTlsValidationContextSchema = type({
  'subjectAlternativeNames?': type(SubjectAlternativeNamesSchema).and(
    type('unknown').describe(
      "A reference to an object that represents the SANs for a listener's Transport Layer Security (TLS) validation context.",
    ),
  ),
  trust: type(ListenerTlsValidationContextTrustSchema).and(
    type('unknown').describe(
      'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
    ),
  ),
}).describe(
  "An object that represents a listener's Transport Layer Security (TLS) validation context.",
)

export type ListenerTlsValidationContextSchema = typeof ListenerTlsValidationContextSchema.infer

export const ListenerTlsSchema = type({
  certificate: type(ListenerTlsCertificateSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a listener's Transport Layer Security (TLS) certificate.",
    ),
  ),
  mode: type(ListenerTlsModeSchema).and(
    type('unknown').describe(
      '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
    ),
  ),
  'validation?': type(ListenerTlsValidationContextSchema).and(
    type('unknown').describe(
      "A reference to an object that represents a listener's Transport Layer Security (TLS) validation context.",
    ),
  ),
}).describe(
  'An object that represents the Transport Layer Security (TLS) properties for a listener.',
)

export type ListenerTlsSchema = typeof ListenerTlsSchema.infer

export const ListenerSchema = type({
  'connectionPool?': type(VirtualNodeConnectionPoolSchema).and(
    type('unknown').describe('The connection pool information for the listener.'),
  ),
  'healthCheck?': type(HealthCheckPolicySchema).and(
    type('unknown').describe('The health check information for the listener.'),
  ),
  'outlierDetection?': type(OutlierDetectionSchema).and(
    type('unknown').describe('The outlier detection information for the listener.'),
  ),
  portMapping: type(PortMappingSchema).and(
    type('unknown').describe('The port mapping information for the listener.'),
  ),
  'timeout?': type(ListenerTimeoutSchema).and(
    type('unknown').describe('An object that represents timeouts for different protocols.'),
  ),
  'tls?': type(ListenerTlsSchema).and(
    type('unknown').describe(
      'A reference to an object that represents the Transport Layer Security (TLS) properties for a listener.',
    ),
  ),
}).describe('An object that represents a listener for a virtual node.')

export type ListenerSchema = typeof ListenerSchema.infer

export const ListenersSchema = type(ListenerSchema).array()

export type ListenersSchema = typeof ListenersSchema.infer

export const FileAccessLogSchema = type({
  'format?': type(LoggingFormatSchema).and(
    type('unknown').describe(
      'The specified format for the logs. The format is either <code>json_format</code> or <code>text_format</code>.',
    ),
  ),
  path: type(FilePathSchema).and(
    type('unknown').describe(
      "<p>The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.</p> <pre><code> &lt;note&gt; &lt;p&gt;The Envoy process must have write permissions to the path that you specify here. Otherwise, Envoy fails to bootstrap properly.&lt;/p&gt; &lt;/note&gt; </code></pre>",
    ),
  ),
}).describe('An object that represents an access log file.')

export type FileAccessLogSchema = typeof FileAccessLogSchema.infer

export const AccessLogSchema = type({
  'file?': type(FileAccessLogSchema).and(
    type('unknown').describe('The file object to send virtual node access logs to.'),
  ),
}).describe('An object that represents the access logging information for a virtual node.')

export type AccessLogSchema = typeof AccessLogSchema.infer

export const LoggingSchema = type({
  'accessLog?': type(AccessLogSchema).and(
    type('unknown').describe('The access log configuration for a virtual node.'),
  ),
}).describe('An object that represents the logging information for a virtual node.')

export type LoggingSchema = typeof LoggingSchema.infer

export const AwsCloudMapInstanceAttributeKeySchema = type('string')
  .and(/^[a-zA-Z0-9!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AwsCloudMapInstanceAttributeKeySchema =
  typeof AwsCloudMapInstanceAttributeKeySchema.infer

export const AwsCloudMapInstanceAttributeValueSchema = type('string')
  .and(/^([a-zA-Z0-9!-~][  a-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AwsCloudMapInstanceAttributeValueSchema =
  typeof AwsCloudMapInstanceAttributeValueSchema.infer

export const AwsCloudMapInstanceAttributeSchema = type({
  key: type(AwsCloudMapInstanceAttributeKeySchema).and(
    type('unknown').describe(
      'The name of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
    ),
  ),
  value: type(AwsCloudMapInstanceAttributeValueSchema).and(
    type('unknown').describe(
      'The value of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
    ),
  ),
}).describe(
  '<p>An object that represents the Cloud Map attribute information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
)

export type AwsCloudMapInstanceAttributeSchema = typeof AwsCloudMapInstanceAttributeSchema.infer

export const AwsCloudMapInstanceAttributesSchema = type(AwsCloudMapInstanceAttributeSchema).array()

export type AwsCloudMapInstanceAttributesSchema = typeof AwsCloudMapInstanceAttributesSchema.infer

export const AwsCloudMapNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AwsCloudMapNameSchema = typeof AwsCloudMapNameSchema.infer

export const AwsCloudMapServiceDiscoverySchema = type({
  'attributes?': type(AwsCloudMapInstanceAttributesSchema).and(
    type('unknown').describe(
      'A string map that contains attributes with values that you can use to filter instances by any custom attribute that you specified when you registered the instance. Only instances that match all of the specified key/value pairs will be returned.',
    ),
  ),
  'ipPreference?': type(IpPreferenceSchema).and(
    type('unknown').describe(
      'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
    ),
  ),
  namespaceName: type(AwsCloudMapNameSchema).and(
    type('unknown').describe('The name of the Cloud Map namespace to use.'),
  ),
  serviceName: type(AwsCloudMapNameSchema).and(
    type('unknown').describe('The name of the Cloud Map service to use.'),
  ),
}).describe(
  '<p>An object that represents the Cloud Map service discovery information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
)

export type AwsCloudMapServiceDiscoverySchema = typeof AwsCloudMapServiceDiscoverySchema.infer

export const HostnameSchema = type('string')

export type HostnameSchema = typeof HostnameSchema.infer

export const DnsResponseTypeSchema = type("'LOADBALANCER' | 'ENDPOINTS'")

export type DnsResponseTypeSchema = typeof DnsResponseTypeSchema.infer

export const DnsServiceDiscoverySchema = type({
  hostname: type(HostnameSchema).and(
    type('unknown').describe('Specifies the DNS service discovery hostname for the virtual node. '),
  ),
  'ipPreference?': type(IpPreferenceSchema).and(
    type('unknown').describe(
      'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
    ),
  ),
  'responseType?': type(DnsResponseTypeSchema).and(
    type('unknown').describe('Specifies the DNS response type for the virtual node.'),
  ),
}).describe(
  'An object that represents the DNS service discovery information for your virtual node.',
)

export type DnsServiceDiscoverySchema = typeof DnsServiceDiscoverySchema.infer

export const ServiceDiscoverySchema = type({
  'awsCloudMap?': type(AwsCloudMapServiceDiscoverySchema).and(
    type('unknown').describe('Specifies any Cloud Map information for the virtual node.'),
  ),
  'dns?': type(DnsServiceDiscoverySchema).and(
    type('unknown').describe('Specifies the DNS information for the virtual node.'),
  ),
}).describe('An object that represents the service discovery information for a virtual node.')

export type ServiceDiscoverySchema = typeof ServiceDiscoverySchema.infer

export const VirtualNodeSpecSchema = type({
  'backendDefaults?': type(BackendDefaultsSchema).and(
    type('unknown').describe('A reference to an object that represents the defaults for backends.'),
  ),
  'backends?': type(BackendsSchema).and(
    type('unknown').describe(
      'The backends that the virtual node is expected to send outbound traffic to.',
    ),
  ),
  'listeners?': type(ListenersSchema).and(
    type('unknown').describe(
      'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
    ),
  ),
  'logging?': type(LoggingSchema).and(
    type('unknown').describe(
      'The inbound and outbound access logging information for the virtual node.',
    ),
  ),
  'serviceDiscovery?': type(ServiceDiscoverySchema).and(
    type('unknown').describe(
      'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
    ),
  ),
}).describe('An object that represents the specification of a virtual node.')

export type VirtualNodeSpecSchema = typeof VirtualNodeSpecSchema.infer

export const VirtualNodeStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type VirtualNodeStatusCodeSchema = typeof VirtualNodeStatusCodeSchema.infer

export const VirtualNodeStatusSchema = type({
  status: type(VirtualNodeStatusCodeSchema).and(
    type('unknown').describe('The current status of the virtual node.'),
  ),
}).describe('An object that represents the current status of the virtual node.')

export type VirtualNodeStatusSchema = typeof VirtualNodeStatusSchema.infer

export const VirtualNodeDataSchema = type({
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual node resides in.'),
  ),
  metadata: type(ResourceMetadataSchema).and(
    type('unknown').describe('The associated metadata for the virtual node.'),
  ),
  spec: type(VirtualNodeSpecSchema).and(
    type('unknown').describe('The specifications of the virtual node.'),
  ),
  status: type(VirtualNodeStatusSchema).and(
    type('unknown').describe('The current status for the virtual node.'),
  ),
  virtualNodeName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual node.'),
  ),
}).describe('An object that represents a virtual node returned by a describe operation.')

export type VirtualNodeDataSchema = typeof VirtualNodeDataSchema.infer

export const CreateVirtualNodeOutputSchema = type({
  virtualNode: type(VirtualNodeDataSchema).and(
    type('unknown').describe(
      'The full description of your virtual node following the create call.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateVirtualNodeOutputSchema = typeof CreateVirtualNodeOutputSchema.infer

export const VirtualRouterListenerSchema = type({ portMapping: PortMappingSchema }).describe(
  'An object that represents a virtual router listener.',
)

export type VirtualRouterListenerSchema = typeof VirtualRouterListenerSchema.infer

export const VirtualRouterListenersSchema = type(VirtualRouterListenerSchema).array()

export type VirtualRouterListenersSchema = typeof VirtualRouterListenersSchema.infer

export const VirtualRouterSpecSchema = type({
  'listeners?': type(VirtualRouterListenersSchema).and(
    type('unknown').describe(
      'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
    ),
  ),
}).describe('An object that represents the specification of a virtual router.')

export type VirtualRouterSpecSchema = typeof VirtualRouterSpecSchema.infer

export const VirtualRouterStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type VirtualRouterStatusCodeSchema = typeof VirtualRouterStatusCodeSchema.infer

export const VirtualRouterStatusSchema = type({
  status: type(VirtualRouterStatusCodeSchema).and(
    type('unknown').describe('The current status of the virtual router.'),
  ),
}).describe('An object that represents the status of a virtual router. ')

export type VirtualRouterStatusSchema = typeof VirtualRouterStatusSchema.infer

export const VirtualRouterDataSchema = type({
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual router resides in.'),
  ),
  metadata: type(ResourceMetadataSchema).and(
    type('unknown').describe('The associated metadata for the virtual router.'),
  ),
  spec: type(VirtualRouterSpecSchema).and(
    type('unknown').describe('The specifications of the virtual router.'),
  ),
  status: type(VirtualRouterStatusSchema).and(
    type('unknown').describe('The current status of the virtual router.'),
  ),
  virtualRouterName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual router.'),
  ),
}).describe('An object that represents a virtual router returned by a describe operation.')

export type VirtualRouterDataSchema = typeof VirtualRouterDataSchema.infer

export const CreateVirtualRouterOutputSchema = type({
  virtualRouter: type(VirtualRouterDataSchema).and(
    type('unknown').describe(
      'The full description of your virtual router following the create call.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateVirtualRouterOutputSchema = typeof CreateVirtualRouterOutputSchema.infer

export const VirtualNodeServiceProviderSchema = type({
  virtualNodeName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual node that is acting as a service provider.'),
  ),
}).describe('An object that represents a virtual node service provider.')

export type VirtualNodeServiceProviderSchema = typeof VirtualNodeServiceProviderSchema.infer

export const VirtualRouterServiceProviderSchema = type({
  virtualRouterName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual router that is acting as a service provider.',
    ),
  ),
}).describe('An object that represents a virtual node service provider.')

export type VirtualRouterServiceProviderSchema = typeof VirtualRouterServiceProviderSchema.infer

export const VirtualServiceProviderSchema = type({
  'virtualNode?': type(VirtualNodeServiceProviderSchema).and(
    type('unknown').describe('The virtual node associated with a virtual service.'),
  ),
  'virtualRouter?': type(VirtualRouterServiceProviderSchema).and(
    type('unknown').describe('The virtual router associated with a virtual service.'),
  ),
}).describe('An object that represents the provider for a virtual service.')

export type VirtualServiceProviderSchema = typeof VirtualServiceProviderSchema.infer

export const VirtualServiceSpecSchema = type({
  'provider?': type(VirtualServiceProviderSchema).and(
    type('unknown').describe(
      'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
    ),
  ),
}).describe('An object that represents the specification of a virtual service.')

export type VirtualServiceSpecSchema = typeof VirtualServiceSpecSchema.infer

export const VirtualServiceStatusCodeSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETED'")

export type VirtualServiceStatusCodeSchema = typeof VirtualServiceStatusCodeSchema.infer

export const VirtualServiceStatusSchema = type({
  status: type(VirtualServiceStatusCodeSchema).and(
    type('unknown').describe('The current status of the virtual service.'),
  ),
}).describe('An object that represents the status of a virtual service.')

export type VirtualServiceStatusSchema = typeof VirtualServiceStatusSchema.infer

export const VirtualServiceDataSchema = type({
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual service resides in.'),
  ),
  metadata: ResourceMetadataSchema,
  spec: type(VirtualServiceSpecSchema).and(
    type('unknown').describe('The specifications of the virtual service.'),
  ),
  status: type(VirtualServiceStatusSchema).and(
    type('unknown').describe('The current status of the virtual service.'),
  ),
  virtualServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the virtual service.'),
  ),
}).describe('An object that represents a virtual service returned by a describe operation.')

export type VirtualServiceDataSchema = typeof VirtualServiceDataSchema.infer

export const CreateVirtualServiceOutputSchema = type({
  virtualService: type(VirtualServiceDataSchema).and(
    type('unknown').describe(
      'The full description of your virtual service following the create call.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateVirtualServiceOutputSchema = typeof CreateVirtualServiceOutputSchema.infer

export const DeleteGatewayRouteOutputSchema = type({
  gatewayRoute: type(GatewayRouteDataSchema).and(
    type('unknown').describe('The gateway route that was deleted.'),
  ),
})

export type DeleteGatewayRouteOutputSchema = typeof DeleteGatewayRouteOutputSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseExceptionSchema = typeof ResourceInUseExceptionSchema.infer

export const DeleteMeshOutputSchema = type({
  mesh: type(MeshDataSchema).and(type('unknown').describe('The service mesh that was deleted.')),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteMeshOutputSchema = typeof DeleteMeshOutputSchema.infer

export const DeleteRouteOutputSchema = type({
  route: type(RouteDataSchema).and(type('unknown').describe('The route that was deleted.')),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteRouteOutputSchema = typeof DeleteRouteOutputSchema.infer

export const DeleteVirtualGatewayOutputSchema = type({
  virtualGateway: type(VirtualGatewayDataSchema).and(
    type('unknown').describe('The virtual gateway that was deleted.'),
  ),
})

export type DeleteVirtualGatewayOutputSchema = typeof DeleteVirtualGatewayOutputSchema.infer

export const DeleteVirtualNodeOutputSchema = type({
  virtualNode: type(VirtualNodeDataSchema).and(
    type('unknown').describe('The virtual node that was deleted.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteVirtualNodeOutputSchema = typeof DeleteVirtualNodeOutputSchema.infer

export const DeleteVirtualRouterOutputSchema = type({
  virtualRouter: type(VirtualRouterDataSchema).and(
    type('unknown').describe('The virtual router that was deleted.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteVirtualRouterOutputSchema = typeof DeleteVirtualRouterOutputSchema.infer

export const DeleteVirtualServiceOutputSchema = type({
  virtualService: type(VirtualServiceDataSchema).and(
    type('unknown').describe('The virtual service that was deleted.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteVirtualServiceOutputSchema = typeof DeleteVirtualServiceOutputSchema.infer

export const DescribeGatewayRouteOutputSchema = type({
  gatewayRoute: type(GatewayRouteDataSchema).and(
    type('unknown').describe('The full description of your gateway route.'),
  ),
})

export type DescribeGatewayRouteOutputSchema = typeof DescribeGatewayRouteOutputSchema.infer

export const DescribeMeshOutputSchema = type({
  mesh: type(MeshDataSchema).and(
    type('unknown').describe('The full description of your service mesh.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeMeshOutputSchema = typeof DescribeMeshOutputSchema.infer

export const DescribeRouteOutputSchema = type({
  route: type(RouteDataSchema).and(type('unknown').describe('The full description of your route.')),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeRouteOutputSchema = typeof DescribeRouteOutputSchema.infer

export const DescribeVirtualGatewayOutputSchema = type({
  virtualGateway: type(VirtualGatewayDataSchema).and(
    type('unknown').describe('The full description of your virtual gateway.'),
  ),
})

export type DescribeVirtualGatewayOutputSchema = typeof DescribeVirtualGatewayOutputSchema.infer

export const DescribeVirtualNodeOutputSchema = type({
  virtualNode: type(VirtualNodeDataSchema).and(
    type('unknown').describe('The full description of your virtual node.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeVirtualNodeOutputSchema = typeof DescribeVirtualNodeOutputSchema.infer

export const DescribeVirtualRouterOutputSchema = type({
  virtualRouter: type(VirtualRouterDataSchema).and(
    type('unknown').describe('The full description of your virtual router.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeVirtualRouterOutputSchema = typeof DescribeVirtualRouterOutputSchema.infer

export const DescribeVirtualServiceOutputSchema = type({
  virtualService: type(VirtualServiceDataSchema).and(
    type('unknown').describe('The full description of your virtual service.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeVirtualServiceOutputSchema = typeof DescribeVirtualServiceOutputSchema.infer

export const GatewayRouteRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the gateway route.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  gatewayRouteName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the gateway route.'),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the resource resides in. '),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
  virtualGatewayName: type(ResourceNameSchema).and(
    type('unknown').describe('The virtual gateway that the gateway route is associated with.'),
  ),
}).describe('An object that represents a gateway route returned by a list operation.')

export type GatewayRouteRefSchema = typeof GatewayRouteRefSchema.infer

export const GatewayRouteListSchema = type(GatewayRouteRefSchema).array()

export type GatewayRouteListSchema = typeof GatewayRouteListSchema.infer

export const ListGatewayRoutesOutputSchema = type({
  gatewayRoutes: type(GatewayRouteListSchema).and(
    type('unknown').describe(
      'The list of existing gateway routes for the specified service mesh and virtual gateway.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListGatewayRoutes</code> request. When the results of a <code>ListGatewayRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListGatewayRoutesOutputSchema = typeof ListGatewayRoutesOutputSchema.infer

export const MeshRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) of the service mesh.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(type('unknown').describe('The name of the service mesh.')),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
}).describe('An object that represents a service mesh returned by a list operation.')

export type MeshRefSchema = typeof MeshRefSchema.infer

export const MeshListSchema = type(MeshRefSchema).array()

export type MeshListSchema = typeof MeshListSchema.infer

export const ListMeshesOutputSchema = type({
  meshes: type(MeshListSchema).and(
    type('unknown').describe('The list of existing service meshes.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListMeshes</code> request. When the results of a <code>ListMeshes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListMeshesOutputSchema = typeof ListMeshesOutputSchema.infer

export const RouteRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the route.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the route resides in.'),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  routeName: type(ResourceNameSchema).and(type('unknown').describe('The name of the route.')),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
  virtualRouterName: type(ResourceNameSchema).and(
    type('unknown').describe('The virtual router that the route is associated with.'),
  ),
}).describe('An object that represents a route returned by a list operation.')

export type RouteRefSchema = typeof RouteRefSchema.infer

export const RouteListSchema = type(RouteRefSchema).array()

export type RouteListSchema = typeof RouteListSchema.infer

export const ListRoutesOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListRoutes</code> request. When the results of a <code>ListRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  routes: type(RouteListSchema).and(
    type('unknown').describe(
      'The list of existing routes for the specified service mesh and virtual router.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListRoutesOutputSchema = typeof ListRoutesOutputSchema.infer

export const TagListSchema = type(type(TagRefSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagListSchema = typeof TagListSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListTagsForResource</code> request. When the results of a <code>ListTagsForResource</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  tags: type(TagListSchema).and(type('unknown').describe('The tags for the resource.')),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListTagsForResourceOutputSchema = typeof ListTagsForResourceOutputSchema.infer

export const VirtualGatewayRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the resource.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the resource resides in.'),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
  virtualGatewayName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
}).describe('An object that represents a virtual gateway returned by a list operation.')

export type VirtualGatewayRefSchema = typeof VirtualGatewayRefSchema.infer

export const VirtualGatewayListSchema = type(VirtualGatewayRefSchema).array()

export type VirtualGatewayListSchema = typeof VirtualGatewayListSchema.infer

export const ListVirtualGatewaysOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListVirtualGateways</code> request. When the results of a <code>ListVirtualGateways</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  virtualGateways: type(VirtualGatewayListSchema).and(
    type('unknown').describe(
      'The list of existing virtual gateways for the specified service mesh.',
    ),
  ),
})

export type ListVirtualGatewaysOutputSchema = typeof ListVirtualGatewaysOutputSchema.infer

export const VirtualNodeRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the virtual node.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual node resides in.'),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
  virtualNodeName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual node.'),
  ),
}).describe('An object that represents a virtual node returned by a list operation.')

export type VirtualNodeRefSchema = typeof VirtualNodeRefSchema.infer

export const VirtualNodeListSchema = type(VirtualNodeRefSchema).array()

export type VirtualNodeListSchema = typeof VirtualNodeListSchema.infer

export const ListVirtualNodesOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListVirtualNodes</code> request. When the results of a <code>ListVirtualNodes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  virtualNodes: type(VirtualNodeListSchema).and(
    type('unknown').describe('The list of existing virtual nodes for the specified service mesh.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListVirtualNodesOutputSchema = typeof ListVirtualNodesOutputSchema.infer

export const VirtualRouterRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the virtual router.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual router resides in.'),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
  virtualRouterName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the virtual router.'),
  ),
}).describe('An object that represents a virtual router returned by a list operation.')

export type VirtualRouterRefSchema = typeof VirtualRouterRefSchema.infer

export const VirtualRouterListSchema = type(VirtualRouterRefSchema).array()

export type VirtualRouterListSchema = typeof VirtualRouterListSchema.infer

export const ListVirtualRoutersOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListVirtualRouters</code> request. When the results of a <code>ListVirtualRouters</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  virtualRouters: type(VirtualRouterListSchema).and(
    type('unknown').describe(
      'The list of existing virtual routers for the specified service mesh.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListVirtualRoutersOutputSchema = typeof ListVirtualRoutersOutputSchema.infer

export const VirtualServiceRefSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) for the virtual service.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was created.',
    ),
  ),
  lastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the resource was last updated.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service mesh that the virtual service resides in.'),
  ),
  meshOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  resourceOwner: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
    ),
  ),
  version: type(LongSchema).and(
    type('unknown').describe(
      "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
    ),
  ),
  virtualServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the virtual service.'),
  ),
}).describe('An object that represents a virtual service returned by a list operation.')

export type VirtualServiceRefSchema = typeof VirtualServiceRefSchema.infer

export const VirtualServiceListSchema = type(VirtualServiceRefSchema).array()

export type VirtualServiceListSchema = typeof VirtualServiceListSchema.infer

export const ListVirtualServicesOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListVirtualServices</code> request. When the results of a <code>ListVirtualServices</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  virtualServices: type(VirtualServiceListSchema).and(
    type('unknown').describe(
      'The list of existing virtual services for the specified service mesh.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListVirtualServicesOutputSchema = typeof ListVirtualServicesOutputSchema.infer

export const TagResourceOutputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type TagResourceOutputSchema = typeof TagResourceOutputSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsExceptionSchema = typeof TooManyTagsExceptionSchema.infer

export const UntagResourceOutputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UntagResourceOutputSchema = typeof UntagResourceOutputSchema.infer

export const UpdateGatewayRouteOutputSchema = type({
  gatewayRoute: type(GatewayRouteDataSchema).and(
    type('unknown').describe('A full description of the gateway route that was updated.'),
  ),
})

export type UpdateGatewayRouteOutputSchema = typeof UpdateGatewayRouteOutputSchema.infer

export const UpdateMeshOutputSchema = type({ mesh: MeshDataSchema }).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type UpdateMeshOutputSchema = typeof UpdateMeshOutputSchema.infer

export const UpdateRouteOutputSchema = type({
  route: type(RouteDataSchema).and(
    type('unknown').describe('A full description of the route that was updated.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateRouteOutputSchema = typeof UpdateRouteOutputSchema.infer

export const UpdateVirtualGatewayOutputSchema = type({
  virtualGateway: type(VirtualGatewayDataSchema).and(
    type('unknown').describe('A full description of the virtual gateway that was updated.'),
  ),
})

export type UpdateVirtualGatewayOutputSchema = typeof UpdateVirtualGatewayOutputSchema.infer

export const UpdateVirtualNodeOutputSchema = type({
  virtualNode: type(VirtualNodeDataSchema).and(
    type('unknown').describe('A full description of the virtual node that was updated.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateVirtualNodeOutputSchema = typeof UpdateVirtualNodeOutputSchema.infer

export const UpdateVirtualRouterOutputSchema = type({
  virtualRouter: type(VirtualRouterDataSchema).and(
    type('unknown').describe('A full description of the virtual router that was updated.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateVirtualRouterOutputSchema = typeof UpdateVirtualRouterOutputSchema.infer

export const UpdateVirtualServiceOutputSchema = type({
  virtualService: type(VirtualServiceDataSchema).and(
    type('unknown').describe('A full description of the virtual service that was updated.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateVirtualServiceOutputSchema = typeof UpdateVirtualServiceOutputSchema.infer

export const CreateGatewayRouteInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  gatewayRouteName: type(ResourceNameSchema).and(
    type('unknown').describe('The name to use for the gateway route.'),
  ),
  spec: type(GatewayRouteSpecSchema).and(
    type('unknown').describe('The gateway route specification to apply.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
})

export type CreateGatewayRouteInputSchema = typeof CreateGatewayRouteInputSchema.infer

export const CreateMeshInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  meshName: type(ResourceNameSchema).and(
    type('unknown').describe('The name to use for the service mesh.'),
  ),
  'spec?': type(MeshSpecSchema).and(
    type('unknown').describe('The service mesh specification to apply.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateMeshInputSchema = typeof CreateMeshInputSchema.infer

export const CreateRouteInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  routeName: type(ResourceNameSchema).and(
    type('unknown').describe('The name to use for the route.'),
  ),
  spec: type(RouteSpecSchema).and(type('unknown').describe('The route specification to apply.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateRouteInputSchema = typeof CreateRouteInputSchema.infer

export const CreateVirtualGatewayInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualGatewaySpecSchema).and(
    type('unknown').describe('The virtual gateway specification to apply.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  virtualGatewayName: type(ResourceNameSchema).and(
    type('unknown').describe('The name to use for the virtual gateway.'),
  ),
})

export type CreateVirtualGatewayInputSchema = typeof CreateVirtualGatewayInputSchema.infer

export const CreateVirtualNodeInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualNodeSpecSchema).and(
    type('unknown').describe('The virtual node specification to apply.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  virtualNodeName: type(ResourceNameSchema).and(
    type('unknown').describe('The name to use for the virtual node.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateVirtualNodeInputSchema = typeof CreateVirtualNodeInputSchema.infer

export const CreateVirtualRouterInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualRouterSpecSchema).and(
    type('unknown').describe('The virtual router specification to apply.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  virtualRouterName: type(ResourceNameSchema).and(
    type('unknown').describe('The name to use for the virtual router.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateVirtualRouterInputSchema = typeof CreateVirtualRouterInputSchema.infer

export const CreateVirtualServiceInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualServiceSpecSchema).and(
    type('unknown').describe('The virtual service specification to apply.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  virtualServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name to use for the virtual service.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type CreateVirtualServiceInputSchema = typeof CreateVirtualServiceInputSchema.infer

export const DeleteGatewayRouteInputSchema = type({})

export type DeleteGatewayRouteInputSchema = typeof DeleteGatewayRouteInputSchema.infer

export const DeleteMeshInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteMeshInputSchema = typeof DeleteMeshInputSchema.infer

export const DeleteRouteInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DeleteRouteInputSchema = typeof DeleteRouteInputSchema.infer

export const DeleteVirtualGatewayInputSchema = type({})

export type DeleteVirtualGatewayInputSchema = typeof DeleteVirtualGatewayInputSchema.infer

export const DeleteVirtualNodeInputSchema = type({}).describe('Deletes a virtual node input.')

export type DeleteVirtualNodeInputSchema = typeof DeleteVirtualNodeInputSchema.infer

export const DeleteVirtualRouterInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type DeleteVirtualRouterInputSchema = typeof DeleteVirtualRouterInputSchema.infer

export const DeleteVirtualServiceInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type DeleteVirtualServiceInputSchema = typeof DeleteVirtualServiceInputSchema.infer

export const DescribeGatewayRouteInputSchema = type({})

export type DescribeGatewayRouteInputSchema = typeof DescribeGatewayRouteInputSchema.infer

export const DescribeMeshInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeMeshInputSchema = typeof DescribeMeshInputSchema.infer

export const DescribeRouteInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type DescribeRouteInputSchema = typeof DescribeRouteInputSchema.infer

export const DescribeVirtualGatewayInputSchema = type({})

export type DescribeVirtualGatewayInputSchema = typeof DescribeVirtualGatewayInputSchema.infer

export const DescribeVirtualNodeInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type DescribeVirtualNodeInputSchema = typeof DescribeVirtualNodeInputSchema.infer

export const DescribeVirtualRouterInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type DescribeVirtualRouterInputSchema = typeof DescribeVirtualRouterInputSchema.infer

export const DescribeVirtualServiceInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type DescribeVirtualServiceInputSchema = typeof DescribeVirtualServiceInputSchema.infer

export const ListGatewayRoutesLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListGatewayRoutesLimitSchema = typeof ListGatewayRoutesLimitSchema.infer

export const ListGatewayRoutesInputSchema = type({})

export type ListGatewayRoutesInputSchema = typeof ListGatewayRoutesInputSchema.infer

export const ListMeshesLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListMeshesLimitSchema = typeof ListMeshesLimitSchema.infer

export const ListMeshesInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListMeshesInputSchema = typeof ListMeshesInputSchema.infer

export const ListRoutesLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListRoutesLimitSchema = typeof ListRoutesLimitSchema.infer

export const ListRoutesInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListRoutesInputSchema = typeof ListRoutesInputSchema.infer

export const TagsLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type TagsLimitSchema = typeof TagsLimitSchema.infer

export const ListTagsForResourceInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type ListTagsForResourceInputSchema = typeof ListTagsForResourceInputSchema.infer

export const ListVirtualGatewaysLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListVirtualGatewaysLimitSchema = typeof ListVirtualGatewaysLimitSchema.infer

export const ListVirtualGatewaysInputSchema = type({})

export type ListVirtualGatewaysInputSchema = typeof ListVirtualGatewaysInputSchema.infer

export const ListVirtualNodesLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListVirtualNodesLimitSchema = typeof ListVirtualNodesLimitSchema.infer

export const ListVirtualNodesInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListVirtualNodesInputSchema = typeof ListVirtualNodesInputSchema.infer

export const ListVirtualRoutersLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListVirtualRoutersLimitSchema = typeof ListVirtualRoutersLimitSchema.infer

export const ListVirtualRoutersInputSchema = type({}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type ListVirtualRoutersInputSchema = typeof ListVirtualRoutersInputSchema.infer

export const ListVirtualServicesLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListVirtualServicesLimitSchema = typeof ListVirtualServicesLimitSchema.infer

export const ListVirtualServicesInputSchema = type({}).describe(
  '<zonbook></zonbook><xhtml></xhtml>',
)

export type ListVirtualServicesInputSchema = typeof ListVirtualServicesInputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceInputSchema = type({
  tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type TagResourceInputSchema = typeof TagResourceInputSchema.infer

export const UntagResourceInputSchema = type({
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags to be removed.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UntagResourceInputSchema = typeof UntagResourceInputSchema.infer

export const UpdateGatewayRouteInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(GatewayRouteSpecSchema).and(
    type('unknown').describe(
      'The new gateway route specification to apply. This overwrites the existing data.',
    ),
  ),
})

export type UpdateGatewayRouteInputSchema = typeof UpdateGatewayRouteInputSchema.infer

export const UpdateMeshInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  'spec?': type(MeshSpecSchema).and(
    type('unknown').describe('The service mesh specification to apply.'),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateMeshInputSchema = typeof UpdateMeshInputSchema.infer

export const UpdateRouteInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(RouteSpecSchema).and(
    type('unknown').describe(
      'The new route specification to apply. This overwrites the existing data.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateRouteInputSchema = typeof UpdateRouteInputSchema.infer

export const UpdateVirtualGatewayInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualGatewaySpecSchema).and(
    type('unknown').describe(
      'The new virtual gateway specification to apply. This overwrites the existing data.',
    ),
  ),
})

export type UpdateVirtualGatewayInputSchema = typeof UpdateVirtualGatewayInputSchema.infer

export const UpdateVirtualNodeInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualNodeSpecSchema).and(
    type('unknown').describe(
      'The new virtual node specification to apply. This overwrites the existing data.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateVirtualNodeInputSchema = typeof UpdateVirtualNodeInputSchema.infer

export const UpdateVirtualRouterInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualRouterSpecSchema).and(
    type('unknown').describe(
      'The new virtual router specification to apply. This overwrites the existing data.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateVirtualRouterInputSchema = typeof UpdateVirtualRouterInputSchema.infer

export const UpdateVirtualServiceInputSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
    ),
  ),
  spec: type(VirtualServiceSpecSchema).and(
    type('unknown').describe(
      'The new virtual service specification to apply. This overwrites the existing data.',
    ),
  ),
}).describe('<zonbook></zonbook><xhtml></xhtml>')

export type UpdateVirtualServiceInputSchema = typeof UpdateVirtualServiceInputSchema.infer
