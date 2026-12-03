import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getCluster: t.procedure
    .output(Schema.toStandardSchemaV1(GetClusterInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          'namespaceFilter.includeDeleted': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNamespacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespaces: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          id: Schema.optionalKey(Schema.String),
          weakConsistency: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeNamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespaceSearchAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListSearchAttributesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespacesNamespaceUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          updateInfo: Schema.optionalKey(UpdateNamespaceInfoSchema),
          config: Schema.optionalKey(NamespaceConfigSchema),
          replicationConfig: Schema.optionalKey(NamespaceReplicationConfigSchema),
          securityToken: Schema.optionalKey(Schema.String),
          deleteBadBinary: Schema.optionalKey(Schema.String),
          promoteNamespace: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNexusEndpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNexusEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateNexusEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpointsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetNexusEndpointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterNexusEndpointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, version: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteNexusEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpointsIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Data version for this endpoint. Must match current version.',
            }),
          ),
          spec: Schema.optionalKey(EndpointSpecSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNexusEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
