import { type } from 'arktype'

export const CloseTunnelResponseSchema = type({})

export type CloseTunnelResponseSchema = typeof CloseTunnelResponseSchema.infer

export const TunnelIdSchema = type('string').and(/[a-zA-Z0-9_\-+=:]{1,128}/)

export type TunnelIdSchema = typeof TunnelIdSchema.infer

export const DeleteFlagSchema = type('boolean')

export type DeleteFlagSchema = typeof DeleteFlagSchema.infer

export const CloseTunnelRequestSchema = type({
  tunnelId: type(TunnelIdSchema).and(type('unknown').describe('The ID of the tunnel to close.')),
  'delete?': type(DeleteFlagSchema).and(
    type('unknown').describe(
      'When set to true, IoT Secure Tunneling deletes the tunnel data immediately.',
    ),
  ),
})

export type CloseTunnelRequestSchema = typeof CloseTunnelRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const TunnelArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type TunnelArnSchema = typeof TunnelArnSchema.infer

export const TunnelStatusSchema = type("'OPEN' | 'CLOSED'")

export type TunnelStatusSchema = typeof TunnelStatusSchema.infer

export const ConnectionStatusSchema = type("'CONNECTED' | 'DISCONNECTED'")

export type ConnectionStatusSchema = typeof ConnectionStatusSchema.infer

export const DateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTypeSchema = typeof DateTypeSchema.infer

export const ConnectionStateSchema = type({
  'status?': type(ConnectionStatusSchema).and(
    type('unknown').describe(
      'The connection status of the tunnel. Valid values are <code>CONNECTED</code> and <code>DISCONNECTED</code>.',
    ),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe('The last time the connection status was updated.'),
  ),
}).describe('The state of a connection.')

export type ConnectionStateSchema = typeof ConnectionStateSchema.infer

export const DescriptionSchema = type('string').and(/[^\p{C}]{1,2048}/u)

export type DescriptionSchema = typeof DescriptionSchema.infer

export const ThingNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ThingNameSchema = typeof ThingNameSchema.infer

export const ServiceSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ServiceSchema = typeof ServiceSchema.infer

export const ServiceListSchema = type(type(ServiceSchema).array()).and(type('unknown[] >= 1'))

export type ServiceListSchema = typeof ServiceListSchema.infer

export const DestinationConfigSchema = type({
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the IoT thing to which you want to connect.'),
  ),
  services: type(ServiceListSchema).and(
    type('unknown').describe(
      'A list of service names that identify the target application. The IoT client running on the destination device reads this value and uses it to look up a port or an IP address and a port. The IoT client instantiates the local proxy, which uses this information to connect to the destination application.',
    ),
  ),
}).describe('The destination configuration.')

export type DestinationConfigSchema = typeof DestinationConfigSchema.infer

export const TimeoutInMinSchema = type('number.integer >= 1 & number.integer <= 720')

export type TimeoutInMinSchema = typeof TimeoutInMinSchema.infer

export const TimeoutConfigSchema = type({
  'maxLifetimeTimeoutMinutes?': type(TimeoutInMinSchema).and(
    type('unknown').describe(
      'The maximum amount of time (in minutes) a tunnel can remain open. If not specified, maxLifetimeTimeoutMinutes defaults to 720 minutes. Valid values are from 1 minute to 12 hours (720 minutes) ',
    ),
  ),
}).describe('Tunnel timeout configuration.')

export type TimeoutConfigSchema = typeof TimeoutConfigSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe(
  'An arbitary key/value pair used to add searchable metadata to secure tunnel resources.',
)

export type TagSchema = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagListSchema = typeof TagListSchema.infer

export const TunnelSchema = type({
  'tunnelId?': type(TunnelIdSchema).and(
    type('unknown').describe('A unique alpha-numeric ID that identifies a tunnel.'),
  ),
  'tunnelArn?': type(TunnelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a tunnel.'),
  ),
  'status?': type(TunnelStatusSchema).and(
    type('unknown').describe('The status of a tunnel. Valid values are: Open and Closed.'),
  ),
  'sourceConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The connection state of the source application.'),
  ),
  'destinationConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The connection state of the destination application.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the tunnel.'),
  ),
  'destinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      'The destination configuration that specifies the thing name of the destination device and a service name that the local proxy uses to connect to the destination application.',
    ),
  ),
  'timeoutConfig?': type(TimeoutConfigSchema).and(
    type('unknown').describe('Timeout configuration for the tunnel.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tag metadata associated with the secure tunnel.'),
  ),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time when the tunnel was created.'),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe('The last time the tunnel was updated.'),
  ),
}).describe('A connection between a source computer and a destination device.')

export type TunnelSchema = typeof TunnelSchema.infer

export const DescribeTunnelResponseSchema = type({
  'tunnel?': type(TunnelSchema).and(type('unknown').describe('The tunnel being described.')),
})

export type DescribeTunnelResponseSchema = typeof DescribeTunnelResponseSchema.infer

export const DescribeTunnelRequestSchema = type({
  tunnelId: type(TunnelIdSchema).and(type('unknown').describe('The tunnel to describe.')),
})

export type DescribeTunnelRequestSchema = typeof DescribeTunnelRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags for the specified resource.'),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceNameSchema = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const TunnelSummarySchema = type({
  'tunnelId?': type(TunnelIdSchema).and(
    type('unknown').describe('The unique alpha-numeric identifier for the tunnel.'),
  ),
  'tunnelArn?': type(TunnelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the tunnel. '),
  ),
  'status?': type(TunnelStatusSchema).and(
    type('unknown').describe('The status of a tunnel. Valid values are: Open and Closed.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the tunnel.'),
  ),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time the tunnel was created.'),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time the tunnel was last updated.'),
  ),
}).describe('Information about the tunnel.')

export type TunnelSummarySchema = typeof TunnelSummarySchema.infer

export const TunnelSummaryListSchema = type(TunnelSummarySchema).array()

export type TunnelSummaryListSchema = typeof TunnelSummaryListSchema.infer

export const NextTokenSchema = type('string').and(/[a-zA-Z0-9_=-]{1,4096}/)

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListTunnelsResponseSchema = type({
  'tunnelSummaries?': type(TunnelSummaryListSchema).and(
    type('unknown').describe(
      'A short description of the tunnels in an Amazon Web Services account.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListTunnelsResponseSchema = typeof ListTunnelsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListTunnelsRequestSchema = type({
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the IoT thing associated with the destination device.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return at once.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'To retrieve the next set of results, the nextToken value from a previous response; otherwise null to receive the first set of results.',
    ),
  ),
})

export type ListTunnelsRequestSchema = typeof ListTunnelsRequestSchema.infer

export const ClientAccessTokenSchema = type('string')

export type ClientAccessTokenSchema = typeof ClientAccessTokenSchema.infer

export const OpenTunnelResponseSchema = type({
  'tunnelId?': type(TunnelIdSchema).and(
    type('unknown').describe('A unique alpha-numeric tunnel ID.'),
  ),
  'tunnelArn?': type(TunnelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name for the tunnel.'),
  ),
  'sourceAccessToken?': type(ClientAccessTokenSchema).and(
    type('unknown').describe(
      'The access token the source local proxy uses to connect to IoT Secure Tunneling.',
    ),
  ),
  'destinationAccessToken?': type(ClientAccessTokenSchema).and(
    type('unknown').describe(
      'The access token the destination local proxy uses to connect to IoT Secure Tunneling.',
    ),
  ),
})

export type OpenTunnelResponseSchema = typeof OpenTunnelResponseSchema.infer

export const OpenTunnelRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A short text description of the tunnel. '),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('A collection of tag metadata.')),
  'destinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe('The destination configuration for the OpenTunnel request.'),
  ),
  'timeoutConfig?': type(TimeoutConfigSchema).and(
    type('unknown').describe('Timeout configuration for a tunnel.'),
  ),
})

export type OpenTunnelRequestSchema = typeof OpenTunnelRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const RotateTunnelAccessTokenResponseSchema = type({
  'tunnelArn?': type(TunnelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name for the tunnel.'),
  ),
  'sourceAccessToken?': type(ClientAccessTokenSchema).and(
    type('unknown').describe(
      'The client access token that the source local proxy uses to connect to IoT Secure Tunneling.',
    ),
  ),
  'destinationAccessToken?': type(ClientAccessTokenSchema).and(
    type('unknown').describe(
      'The client access token that the destination local proxy uses to connect to IoT Secure Tunneling.',
    ),
  ),
})

export type RotateTunnelAccessTokenResponseSchema =
  typeof RotateTunnelAccessTokenResponseSchema.infer

export const ClientModeSchema = type("'SOURCE' | 'DESTINATION' | 'ALL'")

export type ClientModeSchema = typeof ClientModeSchema.infer

export const RotateTunnelAccessTokenRequestSchema = type({
  tunnelId: type(TunnelIdSchema).and(
    type('unknown').describe('The tunnel for which you want to rotate the access tokens.'),
  ),
  clientMode: type(ClientModeSchema).and(
    type('unknown').describe(
      'The mode of the client that will use the client token, which can be either the source or destination, or both source and destination.',
    ),
  ),
  'destinationConfig?': DestinationConfigSchema,
})

export type RotateTunnelAccessTokenRequestSchema = typeof RotateTunnelAccessTokenRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the resource.'),
  ),
  tags: type(TagListSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
  tagKeys: type(TagKeyListSchema).and(type('unknown').describe('The keys of the tags to remove.')),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer
