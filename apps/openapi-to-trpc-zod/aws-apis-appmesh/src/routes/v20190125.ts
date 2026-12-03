import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    )
    .output(ListGatewayRoutesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualGatewayName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        gatewayRouteName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the gateway route.' }),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of a gRPC gateway route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of an HTTP/2 gateway route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of an HTTP gateway route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                GatewayRoutePrioritySchema,
                z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that represents a gateway route specification. Specify one gateway route type.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateGatewayRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125Meshes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMeshesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125Meshes: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        meshName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the service mesh.' }),
        spec: z
          .object({
            egressFilter: z
              .intersection(
                EgressFilterSchema,
                z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
              )
              .exactOptional(),
            serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a service mesh.' })
          .exactOptional(),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
        virtualRouterName: z.string().min(1).max(255),
      }),
    )
    .output(ListRoutesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualRouterName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        routeName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the route.' }),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a gRPC route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP/2 route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                RoutePrioritySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  }),
              )
              .exactOptional(),
            tcpRoute: z
              .intersection(
                TcpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a TCP route.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents a route specification. Specify one route type.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGateways: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVirtualGatewaysOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGateways: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                VirtualGatewayBackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                VirtualGatewayListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: VirtualGatewayLoggingSchema.exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a service mesh resource.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualGatewayName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the virtual gateway.' }),
      }),
    )
    .output(CreateVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualNodes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVirtualNodesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualNodes: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                BackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            backends: z
              .intersection(
                BackendsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The backends that the virtual node is expected to send outbound traffic to.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                ListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: z
              .intersection(
                LoggingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The inbound and outbound access logging information for the virtual node.',
                  }),
              )
              .exactOptional(),
            serviceDiscovery: z
              .intersection(
                ServiceDiscoverySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a virtual node.' }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualNodeName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the virtual node.' }),
      }),
    )
    .output(CreateVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouters: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVirtualRoutersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouters: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            listeners: z
              .intersection(
                VirtualRouterListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual router.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualRouterName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the virtual router.' }),
      }),
    )
    .output(CreateVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualServices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVirtualServicesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualServices: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            provider: z
              .intersection(
                VirtualServiceProviderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual service.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualServiceName: z
          .string()
          .meta({ description: 'The name to use for the virtual service.' }),
      }),
    )
    .output(CreateVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        z.object({
          gatewayRouteName: z.string().min(1).max(255),
          meshName: z.string().min(1).max(255),
          meshOwner: z.string().length(12).exactOptional(),
          virtualGatewayName: z.string().min(1).max(255),
        }),
      )
      .output(DescribeGatewayRouteOutputSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        z.object({
          gatewayRouteName: z.string().min(1).max(255),
          meshName: z.string().min(1).max(255),
          meshOwner: z.string().length(12).exactOptional(),
          virtualGatewayName: z.string().min(1).max(255),
          clientToken: z
            .string()
            .meta({
              description:
                'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            })
            .exactOptional(),
          spec: z
            .object({
              grpcRoute: z
                .intersection(
                  GrpcGatewayRouteSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'An object that represents the specification of a gRPC gateway route.',
                    }),
                )
                .exactOptional(),
              http2Route: z
                .intersection(
                  HttpGatewayRouteSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'An object that represents the specification of an HTTP/2 gateway route.',
                    }),
                )
                .exactOptional(),
              httpRoute: z
                .intersection(
                  HttpGatewayRouteSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'An object that represents the specification of an HTTP gateway route.',
                    }),
                )
                .exactOptional(),
              priority: z
                .intersection(
                  GatewayRoutePrioritySchema,
                  z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'An object that represents a gateway route specification. Specify one gateway route type.',
            }),
        }),
      )
      .output(UpdateGatewayRouteOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        z.object({
          gatewayRouteName: z.string().min(1).max(255),
          meshName: z.string().min(1).max(255),
          meshOwner: z.string().length(12).exactOptional(),
          virtualGatewayName: z.string().min(1).max(255),
        }),
      )
      .output(DeleteGatewayRouteOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV20190125MeshesMeshName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
      }),
    )
    .output(DescribeMeshOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            egressFilter: z
              .intersection(
                EgressFilterSchema,
                z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
              )
              .exactOptional(),
            serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a service mesh.' })
          .exactOptional(),
      }),
    )
    .output(UpdateMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshName: t.procedure
    .input(z.object({ meshName: z.string().min(1).max(255) }))
    .output(DeleteMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        routeName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    )
    .output(DescribeRouteOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        routeName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a gRPC route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP/2 route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                RoutePrioritySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  }),
              )
              .exactOptional(),
            tcpRoute: z
              .intersection(
                TcpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a TCP route.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents a route specification. Specify one route type.',
          }),
      }),
    )
    .output(UpdateRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        routeName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    )
    .output(DeleteRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    )
    .output(DescribeVirtualGatewayOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualGatewayName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                VirtualGatewayBackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                VirtualGatewayListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: VirtualGatewayLoggingSchema.exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a service mesh resource.',
          }),
      }),
    )
    .output(UpdateVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    )
    .output(DeleteVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualNodeName: z.string().min(1).max(255),
      }),
    )
    .output(DescribeVirtualNodeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualNodeName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                BackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            backends: z
              .intersection(
                BackendsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The backends that the virtual node is expected to send outbound traffic to.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                ListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: z
              .intersection(
                LoggingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The inbound and outbound access logging information for the virtual node.',
                  }),
              )
              .exactOptional(),
            serviceDiscovery: z
              .intersection(
                ServiceDiscoverySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a virtual node.' }),
      }),
    )
    .output(UpdateVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualNodeName: z.string().min(1).max(255),
      }),
    )
    .output(DeleteVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualRouterName: z.string().min(1).max(255),
      }),
    )
    .output(DescribeVirtualRouterOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualRouterName: z.string().min(1).max(255),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            listeners: z
              .intersection(
                VirtualRouterListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual router.',
          }),
      }),
    )
    .output(UpdateVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualRouterName: z.string().min(1).max(255),
      }),
    )
    .output(DeleteVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualServiceName: z.string(),
      }),
    )
    .output(DescribeVirtualServiceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualServiceName: z.string(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            provider: z
              .intersection(
                VirtualServiceProviderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual service.',
          }),
      }),
    )
    .output(UpdateVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      z.object({
        meshName: z.string().min(1).max(255),
        meshOwner: z.string().length(12).exactOptional(),
        virtualServiceName: z.string(),
      }),
    )
    .output(DeleteVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125TagsResourceArn: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.string(),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125TagResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125UntagResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string(),
        tagKeys: z
          .array(TagKeySchema)
          .min(0)
          .max(50)
          .meta({ description: 'The keys of the tags to be removed.' }),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
