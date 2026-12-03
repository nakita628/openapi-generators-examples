import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DescribeNamespaceResponseSchema,
  EndpointSpecSchema,
  GetClusterInfoResponseSchema,
  GetNexusEndpointResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListSearchAttributesResponseSchema,
  NamespaceConfigSchema,
  NamespaceReplicationConfigSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getCluster: t.procedure.output(GetClusterInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClusterNamespaces: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          'namespaceFilter.includeDeleted': v.boolean(),
        }),
      ),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespaces: t.procedure
    .input(RegisterNamespaceRequestSchema)
    .output(RegisterNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespace: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        id: v.optional(v.string()),
        weakConsistency: v.optional(v.boolean()),
      }),
    )
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespaceSearchAttributes: t.procedure
    .input(v.object({ namespace: v.string() }))
    .output(ListSearchAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespacesNamespaceUpdate: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        updateInfo: v.optional(UpdateNamespaceInfoSchema),
        config: v.optional(NamespaceConfigSchema),
        replicationConfig: v.optional(NamespaceReplicationConfigSchema),
        securityToken: v.optional(v.string()),
        deleteBadBinary: v.optional(v.string()),
        promoteNamespace: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(ListNexusEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpoints: t.procedure
    .input(CreateNexusEndpointRequestSchema)
    .output(CreateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpointsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetNexusEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterNexusEndpointsId: t.procedure
    .input(v.object({ id: v.string(), version: v.optional(v.string()) }))
    .output(DeleteNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpointsIdUpdate: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('Data version for this endpoint. Must match current version.'),
          ),
        ),
        spec: v.optional(EndpointSpecSchema),
      }),
    )
    .output(UpdateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
