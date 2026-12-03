import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        'namespaceFilter.includeDeleted': z.boolean().exactOptional(),
      }),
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
      z.object({
        namespace: z.string(),
        id: z.string().exactOptional(),
        weakConsistency: z.boolean().exactOptional(),
      }),
    )
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespaceSearchAttributes: t.procedure
    .input(z.object({ namespace: z.string() }))
    .output(ListSearchAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespacesNamespaceUpdate: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        updateInfo: UpdateNamespaceInfoSchema.exactOptional(),
        config: NamespaceConfigSchema.exactOptional(),
        replicationConfig: NamespaceReplicationConfigSchema.exactOptional(),
        securityToken: z.string().exactOptional(),
        deleteBadBinary: z.string().exactOptional(),
        promoteNamespace: z
          .boolean()
          .meta({
            description:
              'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpoints: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(GetNexusEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterNexusEndpointsId: t.procedure
    .input(z.object({ id: z.string(), version: z.string().exactOptional() }))
    .output(DeleteNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpointsIdUpdate: t.procedure
    .input(
      z.object({
        id: z.string(),
        version: z
          .string()
          .meta({ description: 'Data version for this endpoint. Must match current version.' })
          .exactOptional(),
        spec: EndpointSpecSchema.exactOptional(),
      }),
    )
    .output(UpdateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
