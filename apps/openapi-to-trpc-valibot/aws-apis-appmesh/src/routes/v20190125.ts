import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BackendDefaultsSchema,
  BackendsSchema,
  CreateGatewayRouteOutputSchema,
  CreateMeshOutputSchema,
  CreateRouteOutputSchema,
  CreateVirtualGatewayOutputSchema,
  CreateVirtualNodeOutputSchema,
  CreateVirtualRouterOutputSchema,
  CreateVirtualServiceOutputSchema,
  DeleteGatewayRouteOutputSchema,
  DeleteMeshOutputSchema,
  DeleteRouteOutputSchema,
  DeleteVirtualGatewayOutputSchema,
  DeleteVirtualNodeOutputSchema,
  DeleteVirtualRouterOutputSchema,
  DeleteVirtualServiceOutputSchema,
  DescribeGatewayRouteOutputSchema,
  DescribeMeshOutputSchema,
  DescribeRouteOutputSchema,
  DescribeVirtualGatewayOutputSchema,
  DescribeVirtualNodeOutputSchema,
  DescribeVirtualRouterOutputSchema,
  DescribeVirtualServiceOutputSchema,
  EgressFilterSchema,
  GatewayRoutePrioritySchema,
  GrpcGatewayRouteSchema,
  GrpcRouteSchema,
  HttpGatewayRouteSchema,
  HttpRouteSchema,
  ListGatewayRoutesOutputSchema,
  ListMeshesOutputSchema,
  ListRoutesOutputSchema,
  ListTagsForResourceOutputSchema,
  ListVirtualGatewaysOutputSchema,
  ListVirtualNodesOutputSchema,
  ListVirtualRoutersOutputSchema,
  ListVirtualServicesOutputSchema,
  ListenersSchema,
  LoggingSchema,
  MeshServiceDiscoverySchema,
  RoutePrioritySchema,
  ServiceDiscoverySchema,
  TagKeySchema,
  TagRefSchema,
  TagResourceOutputSchema,
  TcpRouteSchema,
  UntagResourceOutputSchema,
  UpdateGatewayRouteOutputSchema,
  UpdateMeshOutputSchema,
  UpdateRouteOutputSchema,
  UpdateVirtualGatewayOutputSchema,
  UpdateVirtualNodeOutputSchema,
  UpdateVirtualRouterOutputSchema,
  UpdateVirtualServiceOutputSchema,
  VirtualGatewayBackendDefaultsSchema,
  VirtualGatewayListenersSchema,
  VirtualGatewayLoggingSchema,
  VirtualRouterListenersSchema,
  VirtualServiceProviderSchema,
} from '../components'

const t = initTRPC.create()

export const v20190125Router = t.router({
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        nextToken: v.optional(v.string()),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(ListGatewayRoutesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        gatewayRouteName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the gateway route.'),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of a gRPC gateway route.',
                  ),
                ),
              ]),
              http2Route: v.intersect([
                HttpGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of an HTTP/2 gateway route.',
                  ),
                ),
              ]),
              httpRoute: v.intersect([
                HttpGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of an HTTP gateway route.',
                  ),
                ),
              ]),
              priority: v.intersect([
                GatewayRoutePrioritySchema,
                v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
              ]),
            }),
          ),
          v.description(
            'An object that represents a gateway route specification. Specify one gateway route type.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    )
    .output(CreateGatewayRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125Meshes: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListMeshesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125Meshes: t.procedure
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        meshName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the service mesh.'),
        ),
        spec: v.optional(
          v.pipe(
            v.partial(
              v.object({
                egressFilter: v.intersect([
                  EgressFilterSchema,
                  v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
                ]),
                serviceDiscovery: MeshServiceDiscoverySchema,
              }),
            ),
            v.description('An object that represents the specification of a service mesh.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    )
    .output(CreateMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        nextToken: v.optional(v.string()),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(ListRoutesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        routeName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the route.'),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a gRPC route.'),
                ),
              ]),
              http2Route: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP/2 route.'),
                ),
              ]),
              httpRoute: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP route.'),
                ),
              ]),
              priority: v.intersect([
                RoutePrioritySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  ),
                ),
              ]),
              tcpRoute: v.intersect([
                TcpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a TCP route.'),
                ),
              ]),
            }),
          ),
          v.description('An object that represents a route specification. Specify one route type.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    )
    .output(CreateRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGateways: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListVirtualGatewaysOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGateways: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                VirtualGatewayBackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                VirtualGatewayListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: VirtualGatewayLoggingSchema,
            }),
          ),
          v.description('An object that represents the specification of a service mesh resource.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualGatewayName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the virtual gateway.'),
        ),
      }),
    )
    .output(CreateVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualNodes: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListVirtualNodesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualNodes: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                BackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              backends: v.intersect([
                BackendsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The backends that the virtual node is expected to send outbound traffic to.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                ListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: v.intersect([
                LoggingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The inbound and outbound access logging information for the virtual node.',
                  ),
                ),
              ]),
              serviceDiscovery: v.intersect([
                ServiceDiscoverySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual node.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualNodeName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the virtual node.'),
        ),
      }),
    )
    .output(CreateVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouters: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListVirtualRoutersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouters: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              listeners: v.intersect([
                VirtualRouterListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual router.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualRouterName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the virtual router.'),
        ),
      }),
    )
    .output(CreateVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualServices: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListVirtualServicesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualServices: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              provider: v.intersect([
                VirtualServiceProviderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual service.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualServiceName: v.pipe(
          v.string(),
          v.description('The name to use for the virtual service.'),
        ),
      }),
    )
    .output(CreateVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        v.object({
          gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
          virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        }),
      )
      .output(DescribeGatewayRouteOutputSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        v.object({
          gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
          virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          clientToken: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
              ),
            ),
          ),
          spec: v.pipe(
            v.partial(
              v.object({
                grpcRoute: v.intersect([
                  GrpcGatewayRouteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An object that represents the specification of a gRPC gateway route.',
                    ),
                  ),
                ]),
                http2Route: v.intersect([
                  HttpGatewayRouteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An object that represents the specification of an HTTP/2 gateway route.',
                    ),
                  ),
                ]),
                httpRoute: v.intersect([
                  HttpGatewayRouteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An object that represents the specification of an HTTP gateway route.',
                    ),
                  ),
                ]),
                priority: v.intersect([
                  GatewayRoutePrioritySchema,
                  v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
                ]),
              }),
            ),
            v.description(
              'An object that represents a gateway route specification. Specify one gateway route type.',
            ),
          ),
        }),
      )
      .output(UpdateGatewayRouteOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        v.object({
          gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
          virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        }),
      )
      .output(DeleteGatewayRouteOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV20190125MeshesMeshName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
      }),
    )
    .output(DescribeMeshOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.optional(
          v.pipe(
            v.partial(
              v.object({
                egressFilter: v.intersect([
                  EgressFilterSchema,
                  v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
                ]),
                serviceDiscovery: MeshServiceDiscoverySchema,
              }),
            ),
            v.description('An object that represents the specification of a service mesh.'),
          ),
        ),
      }),
    )
    .output(UpdateMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshName: t.procedure
    .input(v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DeleteMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DescribeRouteOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a gRPC route.'),
                ),
              ]),
              http2Route: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP/2 route.'),
                ),
              ]),
              httpRoute: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP route.'),
                ),
              ]),
              priority: v.intersect([
                RoutePrioritySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  ),
                ),
              ]),
              tcpRoute: v.intersect([
                TcpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a TCP route.'),
                ),
              ]),
            }),
          ),
          v.description('An object that represents a route specification. Specify one route type.'),
        ),
      }),
    )
    .output(UpdateRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DeleteRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DescribeVirtualGatewayOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                VirtualGatewayBackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                VirtualGatewayListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: VirtualGatewayLoggingSchema,
            }),
          ),
          v.description('An object that represents the specification of a service mesh resource.'),
        ),
      }),
    )
    .output(UpdateVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DeleteVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DescribeVirtualNodeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                BackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              backends: v.intersect([
                BackendsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The backends that the virtual node is expected to send outbound traffic to.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                ListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: v.intersect([
                LoggingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The inbound and outbound access logging information for the virtual node.',
                  ),
                ),
              ]),
              serviceDiscovery: v.intersect([
                ServiceDiscoverySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual node.'),
        ),
      }),
    )
    .output(UpdateVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DeleteVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DescribeVirtualRouterOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              listeners: v.intersect([
                VirtualRouterListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual router.'),
        ),
      }),
    )
    .output(UpdateVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DeleteVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualServiceName: v.string(),
      }),
    )
    .output(DescribeVirtualServiceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualServiceName: v.string(),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              provider: v.intersect([
                VirtualServiceProviderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual service.'),
        ),
      }),
    )
    .output(UpdateVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshOwner: v.optional(v.pipe(v.string(), v.codePoints(12))),
        virtualServiceName: v.string(),
      }),
    )
    .output(DeleteVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125TagsResourceArn: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        resourceArn: v.string(),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125TagResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
          v.description(
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125UntagResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
          v.description('The keys of the tags to be removed.'),
        ),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
