import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes',
    description:
      'Returns a list of existing gateway routes that are associated to a virtual gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualGatewayName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'nextToken?': type('string'),
    }),
  )
  .output(ListGatewayRoutesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes',
    description:
      '<p>Creates a gateway route.</p> <p>A gateway route is attached to a virtual gateway and routes traffic to an existing virtual service. If a route matches a request, it can distribute traffic to a target virtual service.</p> <p>For more information about gateway routes, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/gateway-routes.html">Gateway routes</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualGatewayName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      gatewayRouteName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name to use for the gateway route.'),
      spec: type({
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
      ),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
    }),
  )
  .output(CreateGatewayRouteOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125Meshes = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes',
    description: 'Returns a list of existing service meshes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListMeshesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125Meshes = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes',
    description:
      '<p>Creates a service mesh.</p> <p> A service mesh is a logical boundary for network traffic between services that are represented by resources within the mesh. After you create your service mesh, you can create virtual services, virtual nodes, virtual routers, and routes to distribute traffic between the applications in your mesh.</p> <p>For more information about service meshes, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/meshes.html">Service meshes</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name to use for the service mesh.'),
      'spec?': type({
        'egressFilter?': type(EgressFilterSchema).and(
          type('unknown').describe('The egress filter rules for the service mesh.'),
        ),
        'serviceDiscovery?': MeshServiceDiscoverySchema,
      }).describe('An object that represents the specification of a service mesh.'),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
    }),
  )
  .output(CreateMeshOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes',
    description: 'Returns a list of existing routes in a service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'nextToken?': type('string'),
    }),
  )
  .output(ListRoutesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes',
    description:
      '<p>Creates a route that is associated with a virtual router.</p> <p> You can route several different protocols and define a retry policy for a route. Traffic can be routed to one or more virtual nodes.</p> <p>For more information about routes, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/routes.html">Routes</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      routeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name to use for the route.'),
      spec: type({
        'grpcRoute?': type(GrpcRouteSchema).and(
          type('unknown').describe('An object that represents the specification of a gRPC route.'),
        ),
        'http2Route?': type(HttpRouteSchema).and(
          type('unknown').describe(
            'An object that represents the specification of an HTTP/2 route.',
          ),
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
      }).describe('An object that represents a route specification. Specify one route type.'),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
    }),
  )
  .output(CreateRouteOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualGateways = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualGateways',
    description: 'Returns a list of existing virtual gateways in a service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'nextToken?': type('string'),
    }),
  )
  .output(ListVirtualGatewaysOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualGateways = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualGateways',
    description:
      '<p>Creates a virtual gateway.</p> <p>A virtual gateway allows resources outside your mesh to communicate to resources that are inside your mesh. The virtual gateway represents an Envoy proxy running in an Amazon ECS task, in a Kubernetes service, or on an Amazon EC2 instance. Unlike a virtual node, which represents an Envoy running with an application, a virtual gateway represents Envoy deployed by itself.</p> <p>For more information about virtual gateways, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/virtual_gateways.html">Virtual gateways</a>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'backendDefaults?': type(VirtualGatewayBackendDefaultsSchema).and(
          type('unknown').describe(
            'A reference to an object that represents the defaults for backends.',
          ),
        ),
        'listeners?': type(VirtualGatewayListenersSchema).and(
          type('unknown').describe(
            'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
          ),
        ),
        'logging?': VirtualGatewayLoggingSchema,
      }).describe('An object that represents the specification of a service mesh resource.'),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      virtualGatewayName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name to use for the virtual gateway.'),
    }),
  )
  .output(CreateVirtualGatewayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualNodes = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualNodes',
    description: 'Returns a list of existing virtual nodes.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'nextToken?': type('string'),
    }),
  )
  .output(ListVirtualNodesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualNodes = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualNodes',
    description:
      '<p>Creates a virtual node within a service mesh.</p> <p> A virtual node acts as a logical pointer to a particular task group, such as an Amazon ECS service or a Kubernetes deployment. When you create a virtual node, you can specify the service discovery information for your task group, and whether the proxy running in a task group will communicate with other proxies using Transport Layer Security (TLS).</p> <p>You define a <code>listener</code> for any inbound traffic that your virtual node expects. Any virtual service that your virtual node expects to communicate to is specified as a <code>backend</code>.</p> <p>The response metadata for your new virtual node contains the <code>arn</code> that is associated with the virtual node. Set this value to the full ARN; for example, <code>arn:aws:appmesh:us-west-2:123456789012:myMesh/default/virtualNode/myApp</code>) as the <code>APPMESH_RESOURCE_ARN</code> environment variable for your task group\'s Envoy proxy container in your task definition or pod spec. This is then mapped to the <code>node.id</code> and <code>node.cluster</code> Envoy parameters.</p> <note> <p>By default, App Mesh uses the name of the resource you specified in <code>APPMESH_RESOURCE_ARN</code> when Envoy is referring to itself in metrics and traces. You can override this behavior by setting the <code>APPMESH_RESOURCE_CLUSTER</code> environment variable with your own name.</p> </note> <p>For more information about virtual nodes, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/virtual_nodes.html">Virtual nodes</a>. You must be using <code>1.15.0</code> or later of the Envoy image when setting these variables. For more information aboutApp Mesh Envoy variables, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/envoy.html">Envoy image</a> in the App Mesh User Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'backendDefaults?': type(BackendDefaultsSchema).and(
          type('unknown').describe(
            'A reference to an object that represents the defaults for backends.',
          ),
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
      }).describe('An object that represents the specification of a virtual node.'),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      virtualNodeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name to use for the virtual node.'),
    }),
  )
  .output(CreateVirtualNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualRouters = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualRouters',
    description: 'Returns a list of existing virtual routers in a service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'nextToken?': type('string'),
    }),
  )
  .output(ListVirtualRoutersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualRouters = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualRouters',
    description:
      '<p>Creates a virtual router within a service mesh.</p> <p>Specify a <code>listener</code> for any inbound traffic that your virtual router receives. Create a virtual router for each protocol and port that you need to route. Virtual routers handle traffic for one or more virtual services within your mesh. After you create your virtual router, create and associate routes for your virtual router that direct incoming requests to different virtual nodes.</p> <p>For more information about virtual routers, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/virtual_routers.html">Virtual routers</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'listeners?': type(VirtualRouterListenersSchema).and(
          type('unknown').describe(
            'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
          ),
        ),
      }).describe('An object that represents the specification of a virtual router.'),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name to use for the virtual router.'),
    }),
  )
  .output(CreateVirtualRouterOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualServices = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualServices',
    description: 'Returns a list of existing virtual services in a service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'nextToken?': type('string'),
    }),
  )
  .output(ListVirtualServicesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualServices = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualServices',
    description:
      '<p>Creates a virtual service within a service mesh.</p> <p>A virtual service is an abstraction of a real service that is provided by a virtual node directly or indirectly by means of a virtual router. Dependent services call your virtual service by its <code>virtualServiceName</code>, and those requests are routed to the virtual node or virtual router that is specified as the provider for the virtual service.</p> <p>For more information about virtual services, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/virtual_services.html">Virtual services</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'provider?': type(VirtualServiceProviderSchema).and(
          type('unknown').describe(
            'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
          ),
        ),
      }).describe('An object that represents the specification of a virtual service.'),
      'tags?': type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      virtualServiceName: type('string').describe('The name to use for the virtual service.'),
    }),
  )
  .output(CreateVirtualServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName =
  os
    .route({
      method: 'GET',
      path: '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
      description: 'Describes an existing gateway route.',
      successDescription: 'Success',
    })
    .input(
      type({
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    )
    .output(DescribeGatewayRouteOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName =
  os
    .route({
      method: 'PUT',
      path: '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
      description:
        'Updates an existing gateway route that is associated to a specified virtual gateway in a service mesh.',
      successDescription: 'Success',
    })
    .input(
      type({
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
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
        ),
      }),
    )
    .output(UpdateGatewayRouteOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName =
  os
    .route({
      method: 'DELETE',
      path: '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
      description: 'Deletes an existing gateway route.',
      successDescription: 'Success',
    })
    .input(
      type({
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    )
    .output(DeleteGatewayRouteOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshName = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}',
    description: 'Describes an existing service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DescribeMeshOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshName = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}',
    description: 'Updates an existing service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      'spec?': type({
        'egressFilter?': type(EgressFilterSchema).and(
          type('unknown').describe('The egress filter rules for the service mesh.'),
        ),
        'serviceDiscovery?': MeshServiceDiscoverySchema,
      }).describe('An object that represents the specification of a service mesh.'),
    }),
  )
  .output(UpdateMeshOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshName = os
  .route({
    method: 'DELETE',
    path: '/v20190125/meshes/{meshName}',
    description:
      '<p>Deletes an existing service mesh.</p> <p>You must delete all resources (virtual services, routes, virtual routers, and virtual nodes) in the service mesh before you can delete the mesh itself.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteMeshOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    description: 'Describes an existing route.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      routeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DescribeRouteOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    description: 'Updates an existing route for a specified service mesh and virtual router.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      routeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'grpcRoute?': type(GrpcRouteSchema).and(
          type('unknown').describe('An object that represents the specification of a gRPC route.'),
        ),
        'http2Route?': type(HttpRouteSchema).and(
          type('unknown').describe(
            'An object that represents the specification of an HTTP/2 route.',
          ),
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
      }).describe('An object that represents a route specification. Specify one route type.'),
    }),
  )
  .output(UpdateRouteOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName = os
  .route({
    method: 'DELETE',
    path: '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    description: 'Deletes an existing route.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      routeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DeleteRouteOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    description: 'Describes an existing virtual gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualGatewayName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DescribeVirtualGatewayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    description: 'Updates an existing virtual gateway in a specified service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualGatewayName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'backendDefaults?': type(VirtualGatewayBackendDefaultsSchema).and(
          type('unknown').describe(
            'A reference to an object that represents the defaults for backends.',
          ),
        ),
        'listeners?': type(VirtualGatewayListenersSchema).and(
          type('unknown').describe(
            'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
          ),
        ),
        'logging?': VirtualGatewayLoggingSchema,
      }).describe('An object that represents the specification of a service mesh resource.'),
    }),
  )
  .output(UpdateVirtualGatewayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName = os
  .route({
    method: 'DELETE',
    path: '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    description:
      'Deletes an existing virtual gateway. You cannot delete a virtual gateway if any gateway routes are associated to it.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualGatewayName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DeleteVirtualGatewayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualNodesVirtualNodeName = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    description: 'Describes an existing virtual node.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualNodeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DescribeVirtualNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualNodesVirtualNodeName = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    description: 'Updates an existing virtual node in a specified service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualNodeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'backendDefaults?': type(BackendDefaultsSchema).and(
          type('unknown').describe(
            'A reference to an object that represents the defaults for backends.',
          ),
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
      }).describe('An object that represents the specification of a virtual node.'),
    }),
  )
  .output(UpdateVirtualNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeName = os
  .route({
    method: 'DELETE',
    path: '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    description:
      '<p>Deletes an existing virtual node.</p> <p>You must delete any virtual services that list a virtual node as a service provider before you can delete the virtual node itself.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualNodeName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DeleteVirtualNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualRoutersVirtualRouterName = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    description: 'Describes an existing virtual router.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DescribeVirtualRouterOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualRoutersVirtualRouterName = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    description: 'Updates an existing virtual router in a specified service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'listeners?': type(VirtualRouterListenersSchema).and(
          type('unknown').describe(
            'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
          ),
        ),
      }).describe('An object that represents the specification of a virtual router.'),
    }),
  )
  .output(UpdateVirtualRouterOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterName = os
  .route({
    method: 'DELETE',
    path: '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    description:
      '<p>Deletes an existing virtual router.</p> <p>You must delete any routes associated with the virtual router before you can delete the router itself.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualRouterName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DeleteVirtualRouterOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125MeshesMeshNameVirtualServicesVirtualServiceName = os
  .route({
    method: 'GET',
    path: '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    description: 'Describes an existing virtual service.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualServiceName: type('string'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DescribeVirtualServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125MeshesMeshNameVirtualServicesVirtualServiceName = os
  .route({
    method: 'PUT',
    path: '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    description: 'Updates an existing virtual service in a specified service mesh.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualServiceName: type('string'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      ),
      spec: type({
        'provider?': type(VirtualServiceProviderSchema).and(
          type('unknown').describe(
            'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
          ),
        ),
      }).describe('An object that represents the specification of a virtual service.'),
    }),
  )
  .output(UpdateVirtualServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceName = os
  .route({
    method: 'DELETE',
    path: '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    description: 'Deletes an existing virtual service.',
    successDescription: 'Success',
  })
  .input(
    type({
      meshName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      virtualServiceName: type('string'),
      'meshOwner?': type('string').narrow(
        (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
      ),
    }),
  )
  .output(DeleteVirtualServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV20190125TagsResourceArn = os
  .route({
    method: 'GET',
    path: '/v20190125/tags#resourceArn',
    description: 'List the tags for an App Mesh resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string'),
      resourceArn: type('string'),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125TagResourceArn = os
  .route({
    method: 'PUT',
    path: '/v20190125/tag#resourceArn',
    description:
      "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted.",
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string'),
      tags: type(type(TagRefSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
    }),
  )
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV20190125UntagResourceArn = os
  .route({
    method: 'PUT',
    path: '/v20190125/untag#resourceArn',
    description: 'Deletes specified tags from a resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string'),
      tagKeys: type(type(TagKeySchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe('The keys of the tags to be removed.'),
    }),
  )
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
